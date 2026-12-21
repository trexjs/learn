/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestHandler } from "express";
import aws from "aws-sdk";
import multer from "multer";
import multerS3 from "multer-s3";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(`./environments/.env.${process.env.NODE_ENV}`),
});

aws.config.update({
  secretAccessKey: process.env.AWS_SECRET_KEY,
  accessKeyId: process.env.AWS_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const s3: any = new aws.S3({});

const MIME_TYPE_MAP: any = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/jpg": "jpg",
  "application/pdf": "pdf",
  "video/mp4": "mp4",
};

// Define enum for allowed folder names
enum AllowedFolders {
  VIDEO = "video",
  PHOTOS = "photos",
  LOGO = "logo",
  PROFILE = "profile",
}

// Define FolderMapping interface with allowed folder names as keys
export type FolderMapping = {
  [Key in keyof typeof AllowedFolders]?: string;
};

const singleImageUpload = (folders: FolderMapping): RequestHandler => {
  const uploaders: any[] = [];

  // Create multer uploaders for each field
  Object.entries(folders).forEach(([fieldName, folderName]) => {
    if (!folderName) return; // Skip if folder name is not provided

    const uploader = multer({
      storage: multerS3({
        s3,
        bucket: process.env.AWS_BUCKET as string,
        metadata(req, file, cb) {
          cb(null, { fieldName });
        },
        key(req, file, cb) {
          const imageMimetype = file.mimetype.split("/");
          const fileName = `${Date.now().toString()}.${imageMimetype[1]}`;
          const key = `${folderName}/${fileName}`;
          cb(null, key);
        },
      }),
      fileFilter(req: any, file: any, cb: any) {
        if (!file.originalname.match(/\.(JPG|jpg|jpeg|png|pdf|mp4)$/)) {
          return cb(new Error("Invalid mime type!"), false);
        }
        cb(null, true);
      },
    }).single(fieldName as string); // Use single method for each uploader

    uploaders.push(uploader);
  });

  // Combine multer uploaders into a single middleware function
  return (req, res, next) => {
    // Execute each uploader sequentially
    const uploadPromises = uploaders.map((uploader) => {
      return new Promise<void>((resolve, reject) => {
        uploader(req, res, (err: any) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });
    });

    Promise.all(uploadPromises)
      .then(() => next())
      .catch((err) => next(err));
  };
};

export const imageOldUpload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.AWS_BUCKET as string,
    metadata(req: any, file, cb: any) {
      cb(null, { fieldName: "REACT_CLIENT" });
    },
    key(req: any, file, cb: any) {
      const imageMimetype = file.mimetype.split("/");
      cb(null, Date.now().toString() + "." + imageMimetype[1]);
    },
  }),
  fileFilter: (req: Express.Request, file: Express.Multer.File, cb: any) => {
    if (!file.originalname.match(/\.(JPG|jpg|jpeg|png|pdf|mp4)$/)) {
      return cb(new Error("Invalid mime type!"), false);
    }
    cb(null, true);
  },
});

const imageUpload2 = (folderName: string) => {
  return multer({
    storage: multerS3({
      s3,
      bucket: process.env.AWS_BUCKET as string,
      metadata(req, file, cb) {
        cb(null, { fieldName: "REACT_CLIENT" });
      },
      key(req, file, cb) {
        const imageMimetype = file.mimetype.split("/");
        cb(
          null,
          `${folderName}/${Date.now().toString()}` + "." + imageMimetype[1]
        );
      },
    }),
    fileFilter(req: any, file: any, cb: any) {
      if (!file.originalname.match(/\.(JPG|jpg|jpeg|png|pdf|mp4)$/)) {
        return cb(new Error("Invalid mime type!"), false);
      }
      cb(null, true);
    },
  });
};
