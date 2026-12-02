const {
  generateFoodRecommendations
} = require("../services/aiService");

async function recommendFood(req, res) {
  try {
    const { preferences } = req.body || {};

    if (typeof preferences !== "string" || !preferences.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide food preferences as a non-empty string."
      });
    }

    if (preferences.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Preferences must be 1000 characters or fewer."
      });
    }

    const recommendations = await generateFoodRecommendations(preferences.trim());

    return res.status(200).json({
      success: true,
      message: "Recommendations generated successfully",
      data: recommendations
    });
  } catch (error) {
    console.error("AI recommendation error:", error.message);

    return res.status(error.statusCode || 502).json({
      success: false,
      message: "Unable to generate recommendations right now.",
      ...(process.env.NODE_ENV === "development"
        ? { detail: error.message }
        : {})
    });
  }
}

module.exports = { recommendFood };
