import { GroomingService, PetType } from '../data/salonData';

export type ServiceFilter = PetType | 'all';

export type ServiceCardVariant =
  | 'hero-dog'
  | 'cat-feature'
  | 'bath-feature'
  | 'puppy-compact'
  | 'ticket-express';

export interface ServiceVisualSpec {
  variant: ServiceCardVariant;
  cutoutSrc?: string;
  cutoutAlt?: string;
  circleBg?: string;
}

const SERVICE_VISUALS: Record<string, ServiceVisualSpec> = {
  'full-groom': {
    variant: 'hero-dog',
    cutoutSrc:
      '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4.png',
    cutoutAlt: 'Freshly brushed chestnut Cocker Spaniel sitting calmly',
    circleBg: '#17966B',
  },
  'cat-groom': {
    variant: 'cat-feature',
    cutoutSrc:
      '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971.png',
    cutoutAlt: 'Curious Bengal tabby cat looking up after gentle grooming',
    circleBg: '#FAF8F4',
  },
  'bath-tidy': {
    variant: 'bath-feature',
    cutoutSrc:
      '/assets/aistudio/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503.png',
    cutoutAlt: 'Happy yellow Labrador smiling after a warm bath and brush-out',
    circleBg: '#FFD23F',
  },
  'puppy-intro': {
    variant: 'puppy-compact',
  },
  'nail-express': {
    variant: 'ticket-express',
  },
};

/**
 * Filters salon services by pet type while preserving curated editorial order.
 */
export function filterServicesByPet(
  services: GroomingService[],
  filter: ServiceFilter
): GroomingService[] {
  if (filter === 'all') {
    return services;
  }
  return services.filter((service) => service.petTypes.includes(filter));
}

/**
 * Resolves which pet type should be pre-selected in the booking form when a
 * service card is clicked under the current filter tab.
 */
export function resolveServiceBookingPetType(
  service: Pick<GroomingService, 'petTypes'>,
  activeFilter: ServiceFilter
): PetType {
  if (activeFilter !== 'all' && service.petTypes.includes(activeFilter)) {
    return activeFilter;
  }
  return service.petTypes[0] ?? 'dog';
}

/**
 * Returns the visual treatment & transparent PNG cutout spec for a service ID.
 */
export function getServiceVisualSpec(serviceId: string): ServiceVisualSpec {
  return SERVICE_VISUALS[serviceId] ?? { variant: 'puppy-compact' };
}

/**
 * Splits visible services into an asymmetric editorial collage composition
 * depending on the active filter tab so no filter state leaves awkward gaps.
 */
export function partitionServicesForCollage(
  services: GroomingService[],
  filter: ServiceFilter
): {
  topRow: GroomingService[];
  bottomPrimary: GroomingService | null;
  bottomStack: GroomingService[];
} {
  const visible = filterServicesByPet(services, filter);

  if (filter === 'all') {
    const fullGroom = visible.find((s) => s.id === 'full-groom');
    const catGroom = visible.find((s) => s.id === 'cat-groom');
    const bathTidy = visible.find((s) => s.id === 'bath-tidy') ?? null;
    const puppyIntro = visible.find((s) => s.id === 'puppy-intro');
    const nailExpress = visible.find((s) => s.id === 'nail-express');

    return {
      topRow: [fullGroom, catGroom].filter(
        (s): s is GroomingService => Boolean(s)
      ),
      bottomPrimary: bathTidy,
      bottomStack: [puppyIntro, nailExpress].filter(
        (s): s is GroomingService => Boolean(s)
      ),
    };
  }

  if (filter === 'dog') {
    const fullGroom = visible.find((s) => s.id === 'full-groom');
    const bathTidy = visible.find((s) => s.id === 'bath-tidy');
    const rest = visible.filter(
      (s) => s.id !== 'full-groom' && s.id !== 'bath-tidy'
    );

    return {
      topRow: [fullGroom, bathTidy].filter(
        (s): s is GroomingService => Boolean(s)
      ),
      bottomPrimary: null,
      bottomStack: rest,
    };
  }

  // Cat view: 2-card editorial feature row
  return {
    topRow: visible,
    bottomPrimary: null,
    bottomStack: [],
  };
}
