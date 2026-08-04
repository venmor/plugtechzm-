import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsString } from "class-validator";
import { AuditService } from "./audit.service.js";

class RecordAuditEventDto {
  @IsString()
  actor!: string;

  @IsString()
  action!: string;

  @IsString()
  entity!: string;
}

@ApiTags("audit")
@ApiBearerAuth()
@Controller("audit")
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  listEvents() {
    return { data: this.auditService.listEvents() };
  }

  @Post()
  recordEvent(@Body() input: RecordAuditEventDto) {
    return this.auditService.recordEvent(input);
  }
}
