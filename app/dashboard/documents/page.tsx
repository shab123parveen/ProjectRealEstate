'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Upload, Download, Trash2, Eye, Search, File, Filter } from 'lucide-react'
import { DashboardHeader } from '@/components/layout/dashboard-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { documents, Document } from '@/lib/mock-data'
import { useToast } from '@/hooks/use-toast'

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [documentsList, setDocumentsList] = useState<Document[]>(documents)
  const { toast } = useToast()

  const filteredDocuments = documentsList.filter(doc => {
    if (searchQuery && !doc.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (typeFilter !== 'all' && doc.type !== typeFilter) {
      return false
    }
    return true
  })

  const typeColors = {
    contract: 'success',
    deed: 'info',
    inspection: 'warning',
    insurance: 'purple',
    other: 'secondary'
  } as const

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: formData.get('name') as string,
      type: formData.get('type') as Document['type'],
      propertyId: 'prop-1',
      propertyTitle: formData.get('property') as string,
      uploadedAt: new Date().toISOString().split('T')[0],
      size: '1.2 MB'
    }

    setDocumentsList([newDoc, ...documentsList])
    setShowUploadModal(false)
    toast({
      title: 'Document Uploaded',
      description: 'The document has been successfully uploaded.',
      variant: 'success'
    })
  }

  const handleDelete = (docId: string) => {
    setDocumentsList(documentsList.filter(d => d.id !== docId))
    toast({
      title: 'Document Deleted',
      description: 'The document has been removed.',
      variant: 'destructive'
    })
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="Documents"
        subtitle="Manage property documents and contracts"
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Total Documents', value: documentsList.length, icon: FileText, color: 'blue' },
            { label: 'Contracts', value: documentsList.filter(d => d.type === 'contract').length, icon: File, color: 'green' },
            { label: 'Inspections', value: documentsList.filter(d => d.type === 'inspection').length, icon: Eye, color: 'orange' },
            { label: 'Insurance', value: documentsList.filter(d => d.type === 'insurance').length, icon: FileText, color: 'purple' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-${stat.color}-50 flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Filters and Actions */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="contract">Contracts</SelectItem>
                    <SelectItem value="deed">Deeds</SelectItem>
                    <SelectItem value="inspection">Inspections</SelectItem>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="gap-2" onClick={() => setShowUploadModal(true)}>
                <Upload className="w-4 h-4" />
                Upload Document
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">All Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Document Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Type</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Property</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Upload Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Size</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.map((doc) => (
                      <tr key={doc.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                              <FileText className="w-5 h-5 text-gray-600" />
                            </div>
                            <span className="font-medium text-gray-900">{doc.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant={typeColors[doc.type]} className="capitalize">
                            {doc.type}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{doc.propertyTitle}</td>
                        <td className="py-4 px-4 text-gray-600">{doc.uploadedAt}</td>
                        <td className="py-4 px-4 text-gray-600">{doc.size}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <Download className="w-4 h-4 text-gray-600" />
                            </button>
                            <button 
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              onClick={() => handleDelete(doc.id)}
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredDocuments.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No documents found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upload Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
            <DialogDescription>
              Upload a new document to the system.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <Label htmlFor="name">Document Name</Label>
              <Input id="name" name="name" placeholder="Purchase Agreement - Property XYZ" required />
            </div>
            <div>
              <Label htmlFor="type">Document Type</Label>
              <Select name="type" defaultValue="contract">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="deed">Deed</SelectItem>
                  <SelectItem value="inspection">Inspection</SelectItem>
                  <SelectItem value="insurance">Insurance</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="property">Related Property</Label>
              <Input id="property" name="property" placeholder="Modern Downtown Loft" required />
            </div>
            <div>
              <Label htmlFor="file">File</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-green-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Drag and drop a file, or click to browse</p>
                <p className="text-xs text-gray-400 mt-1">PDF, DOC up to 10MB</p>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowUploadModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Upload Document</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
