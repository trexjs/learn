export const videoList = [
  {
    id: 1,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.mp4",
  },
  {
    id: 2,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780048/commute_system_h1hkle.mp4",
  },
];

export const tumbnailsList = [
  {
    id: 1,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.jpg",
  },
  {
    id: 2,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780048/commute_system_h1hkle.jpg",
  },
  {
    id: 3,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779976/IMG_20240411_093658_fmcxew.jpg",
  },
  {
    id: 4,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713779975/Charak_Puja_e5k7yj.jpg",
  },
  {
    id: 5,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713779975/Charak_Puja_e5k7yj.jpg",
  },
  {
    id: 6,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779953/IMG_1493_vfpskt.jpg",
  },
  {
    id: 7,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779951/IMG_1333_pc7v1x.jpg",
  },
  {
    id: 8,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779948/IMG_1413_wqkodf.jpg",
  },
  {
    id: 9,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779947/Screenshot_2024-02-21_122337_by50so.png",
  },
  {
    id: 10,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779938/Screenshot_2024-02-21_122116_yr0gaw.png",
  },
  {
    id: 11,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779938/Screenshot_2024-02-21_122116_yr0gaw.png",
  },
  {
    id: 12,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779943/Screenshot_2024-02-21_122204_s3mehx.png",
  },
  {
    id: 13,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779933/Screenshot_2024-02-21_121809_lg2dgi.png",
  },
];

export const shortsList = [
  {
    id: 1,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.jpg",
  },
  {
    id: 2,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780048/commute_system_h1hkle.jpg",
  },
  {
    id: 3,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779976/IMG_20240411_093658_fmcxew.jpg",
  },
  {
    id: 11,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779938/Screenshot_2024-02-21_122116_yr0gaw.png",
  },
  {
    id: 12,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779943/Screenshot_2024-02-21_122204_s3mehx.png",
  },
  {
    id: 13,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779933/Screenshot_2024-02-21_121809_lg2dgi.png",
  },
];

export const pictures = [
  {
    id: 1,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.jpg",
  },
  {
    id: 2,
    url: "https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780048/commute_system_h1hkle.jpg",
  },
  {
    id: 3,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779976/IMG_20240411_093658_fmcxew.jpg",
  },
  {
    id: 11,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779938/Screenshot_2024-02-21_122116_yr0gaw.png",
  },
  {
    id: 12,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779943/Screenshot_2024-02-21_122204_s3mehx.png",
  },
  {
    id: 13,
    url: "https://res.cloudinary.com/dmefaiwlu/image/upload/v1713779933/Screenshot_2024-02-21_121809_lg2dgi.png",
  },
];

export function getPictures(id: number) {
  return pictures.at(id);
}

export function getPictureDetails(id: string) {
  const numericId = parseInt(id, 10);
  const filteredPictures = pictures.filter(
    (picture) => picture.id === numericId
  );
  return filteredPictures.at(0)?.url;
}
