import GeneratedImage from '@/models/generated-image';
import { PlanType } from '@/models/plan';

export class ImageSelectionService {
  private selectedImages: GeneratedImage[];
  private userPlan: PlanType;

  constructor(userPlan: PlanType) {
    this.userPlan = userPlan;
    this.selectedImages = [];
  }

  public getSelectedImages(): GeneratedImage[] {
    return this.selectedImages;
  }

  public selectImage(image: GeneratedImage) {
    switch (this.userPlan) {
      case PlanType.Standard:
        this.selectedImages = [image];
      case PlanType.Pro:
        this.selectedImages.push(image);
      default:
        this.selectedImages = [image];
    }
    return this.selectedImages;
  }

  public unselectImage(image: GeneratedImage) {
    this.selectedImages = this.selectedImages.filter(
      (selectedImage: GeneratedImage) =>
        image.imageUrl != selectedImage.imageUrl
    );
    return this.selectedImages;
  }
}
