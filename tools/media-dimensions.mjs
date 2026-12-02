import {readdir,readFile} from 'node:fs/promises';
import {imageSize} from 'image-size';

// Source-image geometry belongs to the asset, independently of a brand preset.
export async function collectMediaDimensions(root) {
  const dimensions={};
  for(const directory of ['assets/glazes','assets/recipes','assets/judith']) {
    const names=(await readdir(new URL(directory+'/',root))).filter(name=>/\.(jpe?g|png|webp|avif)$/i.test(name)).sort();
    for(const name of names) {
      const path=directory+'/'+name;
      const size=imageSize(await readFile(new URL(path,root)));
      let {width,height}=size;
      if(!Number.isInteger(width)||!Number.isInteger(height)||width<=0||height<=0)throw new Error('Invalid media dimensions: '+path);
      if(size.orientation>=5&&size.orientation<=8)[width,height]=[height,width];
      dimensions[path]=[width,height];
    }
  }
  return dimensions;
}
