export interface ResponsiveImageSpec {
  width: number;
  height: number;
  webp400: string;
  webp800: string;
  defaultSizes: string;
}

export const IMAGE_MANIFEST: Record<string, ResponsiveImageSpec> = {
  '/assets/aistudio/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503.png': {
    width: 575,
    height: 871,
    webp400:
      '/assets/optimized/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503-400w.webp',
    webp800:
      '/assets/optimized/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503-800w.webp',
    defaultSizes: '(max-width: 767px) 220px, 420px',
  },
  '/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post__1__5c4ae574.png':
    {
      width: 1314,
      height: 664,
      webp400:
        '/assets/optimized/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post__1__5c4ae574-400w.webp',
      webp800:
        '/assets/optimized/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post__1__5c4ae574-800w.webp',
      defaultSizes: '(max-width: 767px) 280px, 440px',
    },
  '/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post_8e4465ae.png':
    {
      width: 784,
      height: 1224,
      webp400:
        '/assets/optimized/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post_8e4465ae-400w.webp',
      webp800:
        '/assets/optimized/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post_8e4465ae-800w.webp',
      defaultSizes: '(max-width: 767px) 300px, 480px',
    },
  '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971.png':
    {
      width: 471,
      height: 622,
      webp400:
        '/assets/optimized/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971-400w.webp',
      webp800:
        '/assets/optimized/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971-800w.webp',
      defaultSizes: '(max-width: 767px) 180px, 280px',
    },
  '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4.png':
    {
      width: 593,
      height: 948,
      webp400:
        '/assets/optimized/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4-400w.webp',
      webp800:
        '/assets/optimized/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4-800w.webp',
      defaultSizes: '(max-width: 767px) 240px, 380px',
    },
  '/assets/aistudio/image_55e8f221.png': {
    width: 957,
    height: 823,
    webp400: '/assets/optimized/image_55e8f221-400w.webp',
    webp800: '/assets/optimized/image_55e8f221-800w.webp',
    defaultSizes: '(max-width: 767px) 46vw, 480px',
  },
  '/assets/aistudio/image_6c9f93d0.png': {
    width: 678,
    height: 824,
    webp400: '/assets/optimized/image_6c9f93d0-400w.webp',
    webp800: '/assets/optimized/image_6c9f93d0-800w.webp',
    defaultSizes: '(max-width: 767px) 46vw, 420px',
  },
  '/assets/aistudio/image_786321d1.png': {
    width: 700,
    height: 842,
    webp400: '/assets/optimized/image_786321d1-400w.webp',
    webp800: '/assets/optimized/image_786321d1-800w.webp',
    defaultSizes: '(max-width: 767px) 46vw, 420px',
  },
  '/assets/aistudio/image_dcd64775.png': {
    width: 697,
    height: 845,
    webp400: '/assets/optimized/image_dcd64775-400w.webp',
    webp800: '/assets/optimized/image_dcd64775-800w.webp',
    defaultSizes: '(max-width: 767px) 46vw, 420px',
  },
  '/assets/aistudio/image_eca8b200.png': {
    width: 691,
    height: 855,
    webp400: '/assets/optimized/image_eca8b200-400w.webp',
    webp800: '/assets/optimized/image_eca8b200-800w.webp',
    defaultSizes: '(max-width: 767px) 46vw, 420px',
  },
  '/assets/aistudio/logo-pet_727333d7.png': {
    width: 596,
    height: 657,
    webp400: '/assets/optimized/logo-pet_727333d7-400w.webp',
    webp800: '/assets/optimized/logo-pet_727333d7-800w.webp',
    defaultSizes: '80px',
  },
};

export function getResponsiveImageSpec(src: string): ResponsiveImageSpec | null {
  return IMAGE_MANIFEST[src] ?? null;
}

export function buildWebpSrcSet(spec: ResponsiveImageSpec): string {
  return `${spec.webp400} 400w, ${spec.webp800} 800w`;
}
