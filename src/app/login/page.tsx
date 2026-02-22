import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke akun P2P Lending Anda.",
};

export default function LoginPage() {
  return (
    <div className="container px-4 py-12 md:py-20">
      <div className="max-w-md mx-auto">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Masuk</CardTitle>
            <CardDescription>
              Halaman login. Integrasikan dengan backend auth (mis. NextAuth / API login) sesuai kebutuhan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/registrasi">Belum punya akun? Daftar</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
