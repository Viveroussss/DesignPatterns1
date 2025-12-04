import { getLogger } from './utils/logger.js';
import { FileReaderService } from './services/FileReaderService.js';
import { TriangleFactory } from './factories/TriangleFactory.js';
import { PyramidFactory } from './factories/PyramidFactory.js';
import { TriangleService } from './services/TriangleService.js';
import { PyramidService } from './services/PyramidService.js';

async function main() {
  const logger = await getLogger();
  logger.info('Application started');

  try {
    const fileReader = new FileReaderService();
    const triangleService = new TriangleService();
    const pyramidService = new PyramidService();

    const pointsData = await fileReader.readPoints('points.txt');
    logger.info(`Read ${pointsData.length} valid points`);

    const trianglesData = await fileReader.readTriangles('triangles.txt');
    logger.info(`Read ${trianglesData.length} valid triangles`);

    const pyramidsData = await fileReader.readPyramids('pyramids.txt');
    logger.info(`Read ${pyramidsData.length} valid pyramids`);

    trianglesData.forEach((triangleData) => {
      try {
        const triangle = TriangleFactory.createFromString(
          triangleData.data,
          triangleData.id,
        );
        const area = triangleService.calculateArea(triangle);
        const perimeter = triangleService.calculatePerimeter(triangle);
        logger.info(
          `Triangle ${triangle.id}: area=${area.toFixed(2)}, perimeter=${perimeter.toFixed(2)}`,
        );
      } catch (error) {
        logger.error(`Error processing triangle ${triangleData.id}: ${error}`);
      }
    });

    pyramidsData.forEach((pyramidData) => {
      try {
        const pyramid = PyramidFactory.createFromString(
          pyramidData.data,
          pyramidData.id,
        );
        const volume = pyramidService.calculateVolume(pyramid);
        const surfaceArea = pyramidService.calculateSurfaceArea(pyramid);
        logger.info(
          `Pyramid ${pyramid.id}: volume=${volume.toFixed(2)}, surfaceArea=${surfaceArea.toFixed(2)}`,
        );
      } catch (error) {
        logger.error(`Error processing pyramid ${pyramidData.id}: ${error}`);
      }
    });
  } catch (error) {
    logger.error(`Application error: ${error}`);
  }
}

main().catch(() => {
  // Intentionally left blank
});

