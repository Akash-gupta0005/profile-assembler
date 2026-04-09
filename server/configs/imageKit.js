import ImageKit from '@imagekit/nodejs';
import 'dotenv/config'

const imageKit = new ImageKit({
  privateKey: process.env.IMAGE_KIT_PRIVATE_KEY, // This is the default and can be omitted
});

export default imageKit