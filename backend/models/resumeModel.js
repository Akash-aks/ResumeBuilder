import mongoose, { Schema } from 'mongoose'

const ResumeSchema = new mongoose.Schema({
    userID:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required: true,
    },
    title:{
        type: String,
        required: true,
    },
    thumbnailLink:{
        type: String,
    },
    temoplate:{
        theme: String,
        colorPalette: [String]
    },
    profileInfo:{
        profilePreviewUrl: String,
        fullName: String,
        designation: String,
        summary: String,
    },
    contactInfo:{
        email: String,
        phone: String,
        location: String,
        linkedin: String,
        github: String,
        website: String,
    },

    //Now let's create Work Experience
    workExperience:[
        {
            compony: String,
          role: String,
          startDate: String,
          endDate: String,
          description: String,
        },
    ],

    education:[
        {
            degree: String,
            institution: String,
            startDate: String,
            endDate: String,
        },
    ],
    skill:[
        {
            name: String,
            progress: Number,
        },
    ],

    projects:[
        {
            title: String,
            descrption: String,
            github: String,
            liveDemo: String,
        },
    ],

    certification:[
        {
            title: String,
            issuer: String,
            year: String,
        },
    ],

    language:[
        {
            name: String,
            progress: Number,
        },
    ],

    interests: [String],
},
   {
    timestamps: {createdAt: 'createAt', updatedAt:'updatedAt'}
   }
);

export default mongoose.model("Resume", ResumeSchema)
