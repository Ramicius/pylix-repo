import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      firstTimeLogIn?: boolean;
    };
  }

  interface User {
    firstTimeLogIn?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    companyId?: string;
    firstTimeLogIn?: boolean;
  }
}
