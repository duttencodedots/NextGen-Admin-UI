import type { Metadata } from 'next'
import { FileText, Image, Layout, Globe, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: 'CMS',
  description: 'Content management system',
}

const contentSections = [
  {
    title: 'Landing Pages',
    description: 'Manage website landing pages',
    icon: Layout,
    count: 8,
    lastEdited: '2 hours ago',
  },
  {
    title: 'Blog Posts',
    description: 'Create and edit blog content',
    icon: FileText,
    count: 24,
    lastEdited: '1 day ago',
  },
  {
    title: 'Media Library',
    description: 'Upload and manage images',
    icon: Image,
    count: 156,
    lastEdited: '3 hours ago',
  },
  {
    title: 'SEO Settings',
    description: 'Optimize for search engines',
    icon: Globe,
    count: 12,
    lastEdited: '5 days ago',
  },
]

export default function CMSPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Content Management</h1>
          <p className="text-muted-foreground">
            Manage your website content, blog posts, and media assets.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="size-4" />
          Create Content
        </Button>
      </div>

      {/* Content Sections */}
      <div className="grid gap-4 sm:grid-cols-2">
        {contentSections.map((section) => (
          <Card key={section.title} className="border-0 shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/5">
                    <section.icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary">{section.count}</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground">
                Last edited: {section.lastEdited}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Coming Soon Notice */}
      <Card className="border-0 shadow-sm bg-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 mb-4">
            <FileText className="size-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">Full CMS Coming Soon</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-md">
            We&apos;re building a powerful content management system with drag-and-drop editing, 
            version control, and seamless publishing workflows.
          </p>
          <Button variant="outline" className="mt-4">
            Join Waitlist
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
