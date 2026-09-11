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

    // Basic information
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

    age: {
      type: Number,
      required: true,
      min: 18,
      max: 100,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    workType: {
      type: String,
      required: true,
      trim: true,
    },

    // Location
    location: {
      country: {
        type: String,
        required: true,
        trim: true,
      },

      state: {
        type: String,
        required: true,
        trim: true,
      },

      city: {
        type: String,
        required: true,
        trim: true,
      },

      area: {
        type: String,
        trim: true,
        default: null,
      },
    },

    // Profile attributes
    profile: {
      ethnicity: {
        type: String,
        trim: true,
        default: null,
      },

      nationality: {
        type: String,
        trim: true,
        default: null,
      },

      hair: {
        type: String,
        trim: true,
        default: null,
      },

      breast: {
        type: String,
        trim: true,
        default: null,
      },

      bodyType: {
        type: String,
        trim: true,
        default: null,
      },

      appearance: {
        type: String,
        trim: true,
        default: null,
      },

      profileType: {
        type: String,
        trim: true,
        default: null,
      },
    },

    // Listing attributes
    services: {
      type: [String],
      default: [],
    },

    attentionTo: {
      type: [String],
      default: [],
    },

    placeOfService: {
      type: [String],
      default: [],
    },

    // Contact options
    contact: {
      phone: {
        type: String,
        trim: true,
        default: null,
      },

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

      arattai: {
        type: String,
        trim: true,
        default: null,
      },
    },

    // Images
    images: {
      type: [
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
      validate: {
        validator: (images) =>
          images.length >= 1 && images.length <= 5,
        message: "Ad must have between 1 and 5 images",
      },
    },

    // Ad status
    status: {
      type: String,
      enum: ["active", "inactive", "expired"],
      default: "active",
    },

    // Promotion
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
  }
);

// Main listing queries
adSchema.index({
  status: 1,
  category: 1,
  createdAt: -1,
});

adSchema.index({
  status: 1,
  category: 1,
  "location.state": 1,
  "location.city": 1,
  createdAt: -1,
});

// At least one contact method is required
adSchema.pre("validate", function (next) {
  const { phone, whatsapp, telegram, arattai } = this.contact || {};

  if (!phone && !whatsapp && !telegram && !arattai) {
    return next(
      new Error("At least one contact method is required")
    );
  }

  next();
});

const Ad = mongoose.model("Ad", adSchema);

export default Ad;