import { IsNotEmpty, IsString } from "class-validator"
import {CreatePostDto} from "./create-post.dto"
import { PartialType } from '@nestjs/mapped-types';
export class updatePostDto extends PartialType(CreatePostDto) {
@IsString()
@IsNotEmpty()
title:string

@IsString()
@IsNotEmpty()
content :string
}