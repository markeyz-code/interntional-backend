import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Mentor extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  userId?: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ enum: ['universe', 'interntional'], default: 'universe' })
  application: string;

  @Prop()
  title: string;

  @Prop()
  organization: string;

  @Prop()
  yearsExperience: number;

  @Prop()
  linkedin: string;

  @Prop()
  phoneNumber: string;

  @Prop()
  country: string;

  @Prop()
  verificationFileUrl: string;

  @Prop()
  verificationDocumentType: string;

  @Prop({ default: 'pending', enum: ['pending', 'approved', 'rejected'] })
  status: string;

  @Prop()
  avatar: string;

  @Prop()
  bio: string;

  @Prop({ required: true })
  areaOfInterest: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const MentorSchema = SchemaFactory.createForClass(Mentor);
