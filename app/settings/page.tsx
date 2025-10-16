"use client";

import React from "react";
import Link from "next/link";
import { PageTemplate } from "@/components/page-template";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Settings as SettingsIcon,
  Palette,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  User,
  Moon,
  Sun,
  Monitor,
  Smartphone,
  Globe
} from "lucide-react";
import { useTheme } from "@/lib/config/context";
import { themes } from "@/lib/config/themes";

export default function SettingsPage() {
  const { theme, switchTheme, resetConfig } = useTheme();

  const handleResetConfig = () => {
    if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      resetConfig();
    }
  };

  return (
    <PageTemplate
      title="Settings"
      description="Customize your account preferences and app settings"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Account Settings
            </CardTitle>
            <CardDescription>
              Manage your account information and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Profile Information</Label>
                <p className="text-sm text-muted-foreground">
                  Update your personal details and contact information
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/profile">Edit Profile</Link>
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive updates about your orders and promotions
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about order updates on your device
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>
              Customize how the app looks and feels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Label>Theme</Label>
              <p className="text-sm text-muted-foreground">
                Choose your preferred color scheme
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(themes).map(([key, themeConfig]) => (
                  <Button
                    key={key}
                    variant={theme.name === key ? "default" : "outline"}
                    className="flex flex-col items-center gap-2 h-auto p-4"
                    onClick={() => switchTheme(key)}
                  >
                    <div className="flex gap-2">
                      {key === 'light' && <Sun className="h-4 w-4" />}
                      {key === 'dark' && <Moon className="h-4 w-4" />}
                      {key === 'blue' && <Monitor className="h-4 w-4" />}
                      {key === 'green' && <Palette className="h-4 w-4" />}
                    </div>
                    <span className="text-sm font-medium">{themeConfig.label}</span>
                    {theme.name === key && (
                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
                    )}
                  </Button>
                ))}
              </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-red-600">Reset Configuration</Label>
                <p className="text-sm text-muted-foreground">
                  Reset all settings to default values
                </p>
              </div>
              <Button variant="destructive" onClick={handleResetConfig}>
                <AlertTriangle className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Privacy & Security
            </CardTitle>
            <CardDescription>
              Control your privacy settings and security preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Button variant="outline">Enable</Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Data Sharing</Label>
                <p className="text-sm text-muted-foreground">
                  Allow anonymous usage data to improve the app
                </p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Download My Data</Label>
                <p className="text-sm text-muted-foreground">
                  Export all your account data and order history
                </p>
              </div>
              <Button variant="outline">Download</Button>
            </div>
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              App Settings
            </CardTitle>
            <CardDescription>
              Configure app behavior and performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Auto-save Cart</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically save items in your cart
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Offline Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Enable offline browsing and shopping
                </p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Language</Label>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred language
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span className="text-sm">English</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support & Help */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Support & Help
            </CardTitle>
            <CardDescription>
              Get help and support for using the app
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Help Center</Label>
                <p className="text-sm text-muted-foreground">
                  Browse frequently asked questions and guides
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/help">Help Center</Link>
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Contact Support</Label>
                <p className="text-sm text-muted-foreground">
                  Get in touch with our customer support team
                </p>
              </div>
              <Button variant="outline">Contact Us</Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>About</Label>
                <p className="text-sm text-muted-foreground">
                  Learn more about Tagra and our mission
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/about">About Us</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <LogOut className="h-5 w-5" />
              Account Actions
            </CardTitle>
            <CardDescription>
              Irreversible actions for your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-red-600">Sign Out</Label>
                <p className="text-sm text-muted-foreground">
                  Sign out of your account on this device
                </p>
              </div>
              <Button variant="outline">Sign Out</Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-red-600">Delete Account</Label>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button variant="destructive">Delete Account</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTemplate>
  );
}
