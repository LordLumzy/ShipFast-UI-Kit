'use client'
import { Button, Input, Card, CardHeader, CardTitle, CardContent, Badge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal } from '@/components'
import { useState } from 'react'

export default function DashboardPreview() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">React UI Kit</h1>
          <p className="text-muted-foreground">15 production-ready components. Copy, paste, ship.</p>
        </div>

        {/* Buttons */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </section>

        {/* Inputs */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Inputs</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-xl">
            <Input placeholder="Email address" />
            <Input placeholder="Password" type="password" />
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Cards</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">$12,450</p>
                <p className="text-sm text-green-600 mt-1">+18% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">2,847</p>
                <p className="text-sm text-muted-foreground mt-1">Daily unique visitors</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Table */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Table</h2>
          <div className="border rounded-lg overflow-hidden max-w-4xl">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>ShipFast AI</TableCell>
                  <TableCell><Badge variant="secondary">Live</Badge></TableCell>
                  <TableCell className="font-semibold">$490</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Dashboard Kit</TableCell>
                  <TableCell><Badge>Building</Badge></TableCell>
                  <TableCell className="font-semibold">$0</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Dev Portfolio</TableCell>
                  <TableCell><Badge variant="outline">Planned</Badge></TableCell>
                  <TableCell className="font-semibold">$0</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </section>

        {/* Modal */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Modal</h2>
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Confirm Action">
            <p className="text-muted-foreground">Are you sure you want to proceed? This action cannot be undone.</p>
          </Modal>
        </section>
      </div>
    </div>
  )
}
