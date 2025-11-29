import { IsString, IsNotEmpty } from 'class-validator';

export class CreateRuleDto {
    @IsString()
    @IsNotEmpty()
    triggerKeyword: string;

    @IsString()
    @IsNotEmpty()
    replyText: string;
}
