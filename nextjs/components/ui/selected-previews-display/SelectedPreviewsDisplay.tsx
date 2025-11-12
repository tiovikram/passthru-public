import { useState } from 'react';
import Image from 'next/image';

import {
  AspectRatio,
  Box,
  Container,
  Divider,
  Grid,
  GridItem,
  IconButton,
  Input,
  Skeleton,
  Tooltip,
  VStack
} from '@chakra-ui/react';

import {
  MdOutlineFileUpload,
  MdOutlineScreenshotMonitor
} from 'react-icons/md';

import FocusableImageDisplay from './FocusableImageDisplay';
import ImagePromptSection from './ImagePromptSection';

import FileUpload from '@/components/ui/file-upload';

import GeneratedImage from '@/models/generated-image';

import { ImageSelectionService } from '@/services/image-selection-service';

export default function SelectedPreviewsDisplay({
  imageSelectionService,
  images,
  isReadOnly,
  setImages,
  setSelectedImages,
  width
}: {
  imageSelectionService: ImageSelectionService;
  images: (GeneratedImage | null)[];
  isReadOnly: boolean;
  setImages: (images: (GeneratedImage | null)[]) => void;
  setSelectedImages: (selectedImages: string[]) => void;
  width: number | string;
}) {
  const [focusedImageId, setFocusedImageId] = useState<number | null>(
    images ? 0 : null
  );

  function initiateFileUpload() {
    const fileInput = document.getElementById('fileInput');
    fileInput?.click();
  }

  return (
    <VStack>
      {focusedImageId !== null ? (
        <>
          {images && images.length != 0 && images[focusedImageId] ? (
            <>
              <Container
                borderRadius={5}
                marginY={2}
                paddingX={0}
                overflow="hidden"
                w="full"
              >
                <Image
                  alt="image on display preview"
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: '100%', height: '100%' }}
                  src={images[focusedImageId]?.imageUrl as string}
                />
              </Container>
              {isReadOnly ? (
                <></>
              ) : (
                <ImagePromptSection
                  prompt={
                    (images[focusedImageId]?.imagePrompt ?
                    images[focusedImageId]?.imagePrompt : "") as string
                  }
                />
              )}
            </>
          ) : (
            <Container
              borderRadius={5}
              marginY={2}
              paddingX={0}
              overflow="hidden"
              w="100%"
            >
              <AspectRatio ratio={1600 / 832} width={'100w'}>
                <Skeleton w="full" h="full"></Skeleton>
              </AspectRatio>
            </Container>
          )}
          <Divider borderColor="gray.400" />
        </>
      ) : (
        ''
      )}
      <Grid
        templateColumns={{
          base: 'repeat(2, 1fr)',
          sm: 'repeat(3, 1fr)',
          md: 'repeat(4, 1fr)'
        }}
      >
        {images && images.length !== 0 ? (
          Object.entries(images).map((value, index, _) => {
            return value[1] != null ? (
              <GridItem key={index} w="full">
                <FocusableImageDisplay
                  image={value[1].imageUrl}
                  isSelected={imageSelectionService
                    .getSelectedImages()
                    .some(
                      (img) =>
                        img.imageUrl === (value[1] as GeneratedImage).imageUrl
                    )}
                  width={width}
                  select={() => {
                    setFocusedImageId(index);
                    setSelectedImages(
                      imageSelectionService.selectImage(
                      value[1] as GeneratedImage
                    ).map((selectedImage: GeneratedImage) => selectedImage.imageUrl));
                  }}
                  unselect={() => {
                    setFocusedImageId(null);
                    const selectedImages = imageSelectionService.unselectImage(
                      value[1] as GeneratedImage
                    );
                    setSelectedImages(
                      selectedImages.map(
                        (selectedImage: GeneratedImage) =>
                          selectedImage.imageUrl
                      )
                    );
                  }}
                />
              </GridItem>
            ) : (
              <GridItem key={index} minWidth={width}>
                <AspectRatio
                  borderRadius={5}
                  margin={1.5}
                  overflow="hidden"
                  ratio={1600 / 832}
                  width={width}
                >
                  <Skeleton fadeDuration={0.5} h="full" w={width} />
                </AspectRatio>
              </GridItem>
            );
          })
        ) : (
          <></>
        )}
        {isReadOnly ? (
          <></>
        ) : (
          <>
            <GridItem minWidth={width}>
              <Tooltip label="Upload an image or video preview">
                <AspectRatio
                  bgColor="gray.200"
                  borderRadius={5}
                  margin={1.5}
                  overflow="hidden"
                  ratio={1600 / 832}
                >
                  <Box>
                    <IconButton
                      aria-label="Upload an image or video preview"
                      fontSize="2xl"
                      h="full"
                      _hover={{ bgColor: '#00000080', textColor: 'white' }}
                      icon={<MdOutlineFileUpload />}
                      onClick={initiateFileUpload}
                      textColor="black"
                      variant="ghost"
                      w="full"
                    />
                    <FileUpload
                      appendFile={(publicFileUrl: string) =>
                        setImages(
                          images
                            ? images.concat([
                                {
                                  imagePrompt: '',
                                  imageUrl: publicFileUrl
                                }
                              ])
                            : [
                                {
                                  imagePrompt: '',
                                  imageUrl: publicFileUrl
                                }
                              ]
                        )
                      }
                    />
                  </Box>
                </AspectRatio>
              </Tooltip>
            </GridItem>
            <GridItem minWidth={width}>
              <Tooltip label="Create preview from link screenshot">
                <AspectRatio
                  bgColor="gray.200"
                  borderRadius={5}
                  margin={1}
                  overflow="hidden"
                  ratio={1600 / 832}
                >
                  <Box>
                    <IconButton
                      aria-label="Create preview from link screenshot"
                      fontSize="2xl"
                      h="full"
                      _hover={{ bgColor: '#00000080', textColor: 'white' }}
                      icon={<MdOutlineScreenshotMonitor />}
                      textColor="black"
                      variant="ghost"
                      w="full"
                    />
                  </Box>
                </AspectRatio>
              </Tooltip>
            </GridItem>
          </>
        )}
      </Grid>
    </VStack>
  );
}
