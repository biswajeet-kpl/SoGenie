import { GoogleGenAI, Type } from '@google/genai';
import type { BusinessProfile, Campaign, Platform, Post, PerformanceData, PlatformPerformanceData } from '../types';
import { PLATFORMS } from '../constants';

// The API key is retrieved from environment variables.
const API_KEY = process.env.API_KEY;

// Instantiating the GoogleGenAI client.
const ai = new GoogleGenAI({ apiKey: API_KEY! });

// Calls Gemini API to get platform recommendations.
export const getPlatformRecommendations = async (profile: BusinessProfile): Promise<Platform[]> => {
  console.log("Calling Gemini for platform recommendations with profile:", profile);

  if (!profile.name || !profile.description) {
    throw new Error("Business name and description are required to get recommendations.");
  }

  const prompt = `
    Based on the following business profile, recommend the top 3 social media platforms to use from this list: Facebook, Instagram, X, YouTube, WhatsApp.
    For each recommended platform, provide a brief, one-sentence rationale.

    Business Name: ${profile.name}
    Business Description: ${profile.description}
    Marketing Objective: ${profile.objective}

    Return the response as a JSON object in the following format:
    {
      "recommendations": [
        { "platform": "platform_id", "rationale": "reasoning..." },
        { "platform": "platform_id", "rationale": "reasoning..." }
      ]
    }
    The platform_id must be one of: 'facebook', 'instagram', 'x', 'youtube', 'whatsapp'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  rationale: { type: Type.STRING }
                },
                required: ['platform', 'rationale']
              }
            }
          },
          required: ['recommendations']
        }
      }
    });

    const result = JSON.parse(response.text.trim());
    return result.recommendations.map((rec: { platform: string; rationale: string }) => ({
      ...PLATFORMS[rec.platform],
      rationale: rec.rationale
    })).filter(Boolean); // Filter out any potential nulls if platform id is invalid
  } catch (error) {
    console.error("Error fetching platform recommendations:", error);
    throw new Error("Failed to get recommendations from AI. Please try again.");
  }
};


// Calls Gemini API to design a marketing campaign.
export const designCampaign = async (profile: BusinessProfile, campaignInfo: Omit<Campaign, 'id' | 'adCopy' | 'targetAudience' | 'status'>): Promise<Campaign> => {
    console.log("Calling Gemini to design campaign with profile and info:", profile, campaignInfo);
    
    const prompt = `
      Design a marketing campaign based on this business profile and campaign information.
      
      Business Profile:
      - Name: ${profile.name}
      - Description: ${profile.description}
      - Marketing Objective: ${profile.objective}
      
      Campaign Information:
      - Campaign Name: ${campaignInfo.name}
      - Campaign Objective: ${campaignInfo.objective}
      - Budget: $${campaignInfo.budget}
      
      Generate the following for the campaign:
      1.  A short, catchy ad copy (around 2-3 sentences).
      2.  A description of the target audience.
      3.  A list of 2-3 recommended platforms from: 'facebook', 'instagram', 'x', 'youtube'.
      
      Return the response as a JSON object in the following format:
      {
        "adCopy": "...",
        "targetAudience": "...",
        "platforms": ["platform_id1", "platform_id2"]
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              adCopy: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              platforms: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['adCopy', 'targetAudience', 'platforms']
          }
        }
      });
      
      const result = JSON.parse(response.text.trim());

      return {
        ...campaignInfo,
        id: `campaign-${Date.now()}`,
        adCopy: result.adCopy,
        targetAudience: result.targetAudience,
        platforms: result.platforms,
        status: 'Active'
      };

    } catch (error) {
      console.error("Error designing campaign:", error);
      throw new Error("Failed to design campaign with AI. Please try again.");
    }
};

// Calls Gemini API to analyze performance metrics.
export const analyzeMetrics = async (title: string, postData: PerformanceData[], platformData: PlatformPerformanceData[]): Promise<string> => {
    console.log(`Calling Gemini to analyze metrics for ${title}`);
    
    if (platformData.length === 0 && postData.length === 0) {
      return "There is no performance data to analyze yet. Create some posts or campaigns to get started!";
    }

    const prompt = `
      Analyze the following social media performance data for a small business's ${title}.
      Provide concise, actionable insights for a non-expert. The analysis should be 3-4 sentences.

      High-Level Summary (by platform):
      ${platformData.map(p => `- ${p.platform}: ${p.impressions.toLocaleString()} impressions, ${p.clicks.toLocaleString()} clicks, ${p.conversions} conversions.`).join('\n')}

      Top Performing Content (by Clicks):
      ${postData.sort((a,b) => b.clicks - a.clicks).slice(0, 3).map(p => `- "${p.name.substring(0, 40)}...": ${p.clicks.toLocaleString()} clicks, ${p.conversions} conversions.`).join('\n')}
      
      Based on this data:
      1. What is the single most important takeaway?
      2. Which platform is driving the best results and why?
      3. What type of content is resonating most with the audience?
      4. Provide one specific, actionable recommendation. If this is for Paid Campaigns, suggest how to allocate the ad spend.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text.trim();
    } catch (error) {
      console.error("Error analyzing metrics:", error);
      throw new Error("Failed to analyze metrics with AI. Please try again.");
    }
};

// Calls Gemini API to generate a new post.
export const generatePost = async (profile: BusinessProfile): Promise<Omit<Post, 'id' | 'timestamp'>> => {
    console.log("Calling Gemini to generate a post for:", profile.name);
    
    const prompt = `
      You are a social media manager for a business with the following profile:
      - Name: ${profile.name}
      - Description: ${profile.description}
      - Marketing Objective: ${profile.objective}

      Generate a social media post for this business. The post should be engaging and relevant.
      Include some relevant hashtags.
      Also, suggest 2 platforms where this post would perform well from this list: 'facebook', 'instagram', 'x', 'youtube'.
      
      Return the response as a JSON object in the following format:
      {
        "content": "The text content of the post...",
        "platformIds": ["platform_id1", "platform_id2"]
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              content: { type: Type.STRING },
              platformIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['content', 'platformIds']
          }
        }
      });
      
      const result = JSON.parse(response.text.trim());

      return {
        ...result,
        imageUrl: `https://picsum.photos/seed/${Math.random()}/1080/1080`
      };
    } catch (error) {
      console.error("Error generating post:", error);
      throw new Error("Failed to generate post with AI. Please try again.");
    }
};