import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/salonData';
import {
  filterServicesByPet,
  getServiceVisualSpec,
  partitionServicesForCollage,
  resolveServiceBookingPetType,
} from './servicesLayout';

test('filterServicesByPet returns all, dog, and cat subsets accurately', () => {
  const all = filterServicesByPet(SERVICES, 'all');
  const dogs = filterServicesByPet(SERVICES, 'dog');
  const cats = filterServicesByPet(SERVICES, 'cat');

  assert.equal(all.length, 5);
  assert.deepEqual(
    dogs.map((s) => s.id),
    ['full-groom', 'bath-tidy', 'puppy-intro', 'nail-express']
  );
  assert.deepEqual(
    cats.map((s) => s.id),
    ['cat-groom', 'nail-express']
  );
});

test('resolveServiceBookingPetType respects active cat filter on shared services', () => {
  const nailExpress = SERVICES.find((s) => s.id === 'nail-express')!;
  const fullGroom = SERVICES.find((s) => s.id === 'full-groom')!;

  assert.equal(resolveServiceBookingPetType(nailExpress, 'cat'), 'cat');
  assert.equal(resolveServiceBookingPetType(nailExpress, 'dog'), 'dog');
  assert.equal(resolveServiceBookingPetType(nailExpress, 'all'), 'dog');
  assert.equal(resolveServiceBookingPetType(fullGroom, 'cat'), 'dog');
});

test('partitionServicesForCollage preserves all visible items with no drops across filter states', () => {
  const allPartition = partitionServicesForCollage(SERVICES, 'all');
  assert.deepEqual(
    allPartition.topRow.map((s) => s.id),
    ['full-groom', 'cat-groom']
  );
  assert.equal(allPartition.bottomPrimary?.id, 'bath-tidy');
  assert.deepEqual(
    allPartition.bottomStack.map((s) => s.id),
    ['puppy-intro', 'nail-express']
  );

  const dogPartition = partitionServicesForCollage(SERVICES, 'dog');
  assert.deepEqual(
    dogPartition.topRow.map((s) => s.id),
    ['full-groom', 'bath-tidy']
  );
  assert.equal(dogPartition.bottomPrimary, null);
  assert.deepEqual(
    dogPartition.bottomStack.map((s) => s.id),
    ['puppy-intro', 'nail-express']
  );

  const catPartition = partitionServicesForCollage(SERVICES, 'cat');
  assert.deepEqual(
    catPartition.topRow.map((s) => s.id),
    ['cat-groom', 'nail-express']
  );
  assert.equal(catPartition.bottomPrimary, null);
  assert.equal(catPartition.bottomStack.length, 0);
});

test('getServiceVisualSpec maps pop-out cutouts to marquee services and ticket style to express care', () => {
  assert.equal(getServiceVisualSpec('full-groom').variant, 'hero-dog');
  assert.ok(getServiceVisualSpec('full-groom').cutoutSrc);
  assert.equal(getServiceVisualSpec('cat-groom').variant, 'cat-feature');
  assert.ok(getServiceVisualSpec('cat-groom').cutoutSrc);
  assert.equal(getServiceVisualSpec('bath-tidy').variant, 'bath-feature');
  assert.ok(getServiceVisualSpec('bath-tidy').cutoutSrc);
  assert.equal(getServiceVisualSpec('nail-express').variant, 'ticket-express');
});
