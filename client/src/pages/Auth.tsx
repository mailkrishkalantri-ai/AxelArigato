import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function Auth() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock authentication delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-inter">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-syne font-bold text-white tracking-tighter mb-2">ARCHIVE—SALE</h1>
          <p className="text-zinc-500 uppercase tracking-widest text-xs">Access the Collection</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-900 border-zinc-800">
            <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-black">Login</TabsTrigger>
            <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:text-black">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="bg-zinc-950 border-zinc-800 text-white">
              <CardHeader>
                <CardTitle className="font-syne">Welcome Back</CardTitle>
                <CardDescription className="text-zinc-400">Enter your credentials to access your archive.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="bg-zinc-900 border-zinc-800 focus:border-white transition-colors"
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      className="bg-zinc-900 border-zinc-800 focus:border-white transition-colors"
                      required
                      data-testid="input-password"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-white text-black hover:bg-zinc-200 font-bold"
                    disabled={isLoading}
                    data-testid="button-login"
                  >
                    {isLoading ? "Authenticating..." : "Login"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card className="bg-zinc-950 border-zinc-800 text-white">
              <CardHeader>
                <CardTitle className="font-syne">Create Account</CardTitle>
                <CardDescription className="text-zinc-400">Join the archive for exclusive early access.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">Email</Label>
                    <Input 
                      id="reg-email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="bg-zinc-900 border-zinc-800 focus:border-white transition-colors"
                      required
                      data-testid="input-register-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-phone">Phone Number (for SMS updates)</Label>
                    <Input 
                      id="reg-phone" 
                      type="tel" 
                      placeholder="+1 (555) 000-0000" 
                      className="bg-zinc-900 border-zinc-800 focus:border-white transition-colors"
                      data-testid="input-register-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password">Password</Label>
                    <Input 
                      id="reg-password" 
                      type="password" 
                      className="bg-zinc-900 border-zinc-800 focus:border-white transition-colors"
                      required
                      data-testid="input-register-password"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-white text-black hover:bg-zinc-200 font-bold"
                    disabled={isLoading}
                    data-testid="button-register"
                  >
                    {isLoading ? "Creating Account..." : "Register"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8 pt-8 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-[10px] uppercase tracking-[0.2em]">Secure Encryption Active — DB Mock Ready</p>
        </div>
      </motion.div>
    </div>
  );
}
