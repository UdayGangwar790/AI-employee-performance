const axios = require('axios');

const getAIRecommendations = async (req, res, next) => {
  try {
    const { employees } = req.body;
    
    if (!employees || !Array.isArray(employees) || employees.length === 0) {
      return res.status(400).json({ message: 'Please provide an array of employees' });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'OpenRouter API key is missing' });
    }

    const promptText = `
      You are an expert HR AI assistant. Please analyze the following employee data and provide:
      1. Promotion Recommendations (who deserves it and why).
      2. Employee Rankings based on performance and experience.
      3. Training Suggestions based on missing or limited skills.
      4. AI Feedback Generation for each employee (improvement points).
      
      Employees Data:
      ${JSON.stringify(employees, null, 2)}
      
      Provide the response in a structured JSON format matching this schema exactly. Return ONLY valid JSON without any markdown formatting or backticks:
      {
        "rankings": [
           { "name": "Employee Name", "rank": 1, "reason": "..." }
        ],
        "recommendations": [
           { "name": "Employee Name", "type": "Promotion | Training | Improvement", "feedback": "..." }
        ]
      }
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openrouter/free',
        messages: [{ role: 'user', content: promptText }]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5173',
          'X-Title': 'Employee Analytics App'
        }
      }
    );

    let aiContent = response.data.choices[0].message.content;
    
    // Clean up potential markdown formatting from the AI response
    aiContent = aiContent.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const parsedData = JSON.parse(aiContent);
    
    res.json(parsedData);
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);
    res.status(500).json({ message: 'Error generating AI recommendations. Please check API credits or try again.', error: error.message });
  }
};

module.exports = { getAIRecommendations };
