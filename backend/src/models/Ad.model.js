import mongoose from "mongoose";

const adSchema = new mongoose.Schema(
  {
    // Owner
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Basic ad information
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // Location
    location: {
      country: {
        type: String,
        trim: true,
      },

      state: {
        type: String,
        trim: true,
      },

      city: {
        type: String,
        trim: true,
        index: true,
      },
    },

    // Contact options
    contact: {
      whatsapp: {
        type: String,
        trim: true,
        default: null,
      },

      telegram: {
        type: String,
        trim: true,
        default: null,
      },
    },

    // Images
    images: [
      {
        url: {
          type: String,
          required: true,
        },

        publicId: {
          type: String,
          required: true,
        },
      },
    ],

    // Ad status
    status: {
      type: String,
      enum: ["active", "inactive", "expired"],
      default: "active",
      index: true,
    },

    // Future credit / promotion system
    promotion: {
      isBoosted: {
        type: Boolean,
        default: false,
      },

      boostExpiresAt: {
        type: Date,
        default: null,
      },

      isTop: {
        type: Boolean,
        default: false,
      },

      topExpiresAt: {
        type: Date,
        default: null,
      },

      isSuperTop: {
        type: Boolean,
        default: false,
      },

      superTopExpiresAt: {
        type: Date,
        default: null,
      },

      creditsUsed: {
        type: Number,
        default: 0,
        min: 0,
      },
    },
  },

  {
    timestamps: true,
  },
);

const Ad = mongoose.model("Ad", adSchema);

export default Ad;
