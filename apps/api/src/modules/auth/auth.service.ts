import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { roles } from "@plugtechzm/shared";

@Injectable()
export class AuthService {
  constructor(@Inject(JwtService) private readonly jwtService: JwtService) {}

  async issueStaffSession(email: string, password: string) {
    if (process.env.DEMO_AUTH_ENABLED !== "true") {
      throw new UnauthorizedException("Demo auth is disabled. Connect the users table before enabling staff login.");
    }

    if (!email.endsWith("@plugtechzm.app") || password.length < 8) {
      throw new UnauthorizedException("Invalid staff credentials");
    }

    const role = roles[0];
    const accessToken = await this.jwtService.signAsync({
      sub: email,
      email,
      role: role.role,
      permissions: role.permissions,
    });

    return {
      accessToken,
      tokenType: "Bearer",
      expiresIn: 900,
      staff: {
        email,
        role: role.role,
        permissions: role.permissions,
      },
    };
  }
}
