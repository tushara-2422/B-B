import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import Gallery from '@/components/Gallery';
import PageTop from '@/components/PageTop';
import ProjectTypes from '@/components/ProjectTypes';
import Walkthrough from '@/components/Walkthrough';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Residential, commercial, villa and apartment projects in Bangalore, with a walkthrough of a finished home.',
};

export default function Projects() {
  return (
    <>
      <PageTop photo="glass" title="Projects">Four kinds of building, with a walk through a finished home below.</PageTop>
      <p className="note band intro-note">Stock photos: replace them with photos of your own projects.</p>
      <ProjectTypes />
      <Walkthrough />
      <Gallery />
      <CallToAction title="See where we have built" text="The map on the home page shows completed projects across Bangalore." second={['Open the map', '/#map']} />
    </>
  );
}
