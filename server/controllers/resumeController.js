import imageKit from "../configs/imageKit.js";
import Resume from "../models/Resume.js";
import fs from 'fs';


// controller for the resume
// POST : /api/resumes/create


export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { title } = req.body;

        // create new resume
        const newResume = await Resume.create({ userId, title });
        //return success message
        return res.status(201).json({ message: 'Resume created successfully', resume: newResume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// delete resume by id
// DELETE :  /api/resumes/delete

export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;

        await Resume.findOneAndDelete({ userId, _id: resumeId });
        //return success message
        return res.status(201).json({ message: 'Resume deleted successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// get user resume by id
// GET :  /api/resumes/get

export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;

        const resume = await Resume.findOne({ userId, _id: resumeId });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        //return success message
        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;
        return res.status(200).json({ resume });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// get resume by id public
// GET : /api/resumes/public

export const getPublicResumeById = async (req, res) => {
    try {
        const { resumeId } = req.params;

        const resume = await Resume.findOne({ public: true, _id:resumeId });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        //return success message
        return res.status(200).json({ resume });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// controller for updating resume
// PUT : /api/resumes/update

export const updateResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId, resumeData, removeBackground } = req.body;
        const image = req.file;

        let resumeDataCopy;
        if(typeof resumeData === 'string'){
            resumeDataCopy = await JSON.parse(resumeData)
        }else{
            resumeDataCopy=structuredClone(resumeData);
        }

        if (image) {
            const imageBufferData=fs.createReadStream(image.path)
            const response=await  imageKit.files.upload(
                {
                file: imageBufferData,
                fileName: 'resume.png',
                folder:'user-resumes',
                transformation:{
                    pre:'w-300 , h-300, fo-face, z-0.75' + (removeBackground ? ',e_bgremove' : '')
                }
            }
            );
            resumeDataCopy.personal_info.image=response.url;
        } else if (removeBackground && typeof resumeDataCopy.personal_info.image === 'string') {
            // Re-upload existing image with background removal
            const imageResponse = await fetch(resumeDataCopy.personal_info.image);
            const buffer = await imageResponse.arrayBuffer();
            const uploadResponse = await imageKit.files.upload({
                file: Buffer.from(buffer),
                fileName: 'resume.png',
                folder: 'user-resumes',
                transformation: {
                    pre: 'w-300,h-300,fo-face,z-0.75,e_bgremove'
                }
            });
            resumeDataCopy.personal_info.image = uploadResponse.url;
        }

        const resume = await Resume.findOneAndUpdate({ userId, _id: resumeId }, resumeDataCopy, { new: true });

        //return success message
        return res.status(200).json({ message: "Resume saved successfully", resume });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}