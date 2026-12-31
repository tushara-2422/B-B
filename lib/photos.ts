/* Every photo the pages can use. To add one: put the file in public/images, import it here and add its name to the list.
   Importing them lets Next.js read the real size, make a blurred preview and warn at build time if a file is missing. */
import apartment from '@/public/images/apartment.jpg';
import arches from '@/public/images/arches.jpg';
import bath from '@/public/images/bath.jpg';
import bedroom from '@/public/images/bedroom.jpg';
import crane from '@/public/images/crane.jpg';
import dig from '@/public/images/dig.jpg';
import dining from '@/public/images/dining.jpg';
import dusk from '@/public/images/dusk.jpg';
import engineer from '@/public/images/engineer.jpg';
import frame from '@/public/images/frame.jpg';
import glass from '@/public/images/glass.jpg';
import hall from '@/public/images/hall.jpg';
import kitchen from '@/public/images/kitchen.jpg';
import kitchen2 from '@/public/images/kitchen2.jpg';
import living from '@/public/images/living.jpg';
import lounge from '@/public/images/lounge.jpg';
import night from '@/public/images/night.jpg';
import office from '@/public/images/office.jpg';
import paint from '@/public/images/paint.jpg';
import pipes from '@/public/images/pipes.jpg';
import poolhouse from '@/public/images/poolhouse.jpg';
import rebar from '@/public/images/rebar.jpg';
import stageBase from '@/public/images/stage-base.jpg';
import stageFinishing from '@/public/images/stage-finishing.jpg';
import stageReady from '@/public/images/stage-ready.jpg';
import stageStructure from '@/public/images/stage-structure.jpg';
import stageWalls from '@/public/images/stage-walls.jpg';
import treehouse from '@/public/images/treehouse.jpg';
import villa from '@/public/images/villa.jpg';
import weld from '@/public/images/weld.jpg';
import white from '@/public/images/white.jpg';
import risingPlot from '@/public/images/rising/plot.webp';
import risingBase from '@/public/images/rising/base.webp';
import risingFrame from '@/public/images/rising/frame.webp';
import risingBrick from '@/public/images/rising/brick.webp';
import risingHome from '@/public/images/rising/home.webp';

export const photos = {
  apartment,
  arches,
  bath,
  bedroom,
  crane,
  dig,
  dining,
  dusk,
  engineer,
  frame,
  glass,
  hall,
  kitchen,
  kitchen2,
  living,
  lounge,
  night,
  office,
  paint,
  pipes,
  poolhouse,
  rebar,
  'stage-base': stageBase,
  'stage-finishing': stageFinishing,
  'stage-ready': stageReady,
  'stage-structure': stageStructure,
  'stage-walls': stageWalls,
  treehouse,
  villa,
  weld,
  white,
};

export type PhotoName = keyof typeof photos;

/** The same house at five stages, from empty plot to finished home. */
export const rising = [risingPlot, risingBase, risingFrame, risingBrick, risingHome];
