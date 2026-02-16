import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import {
  Users, Phone, Mail, FileText, Filter, Download, RefreshCw,
  Search, ChevronDown, Eye, MessageSquare, Loader2, TrendingUp,
  Clock, CheckCircle2, XCircle, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription
} from '@/components/ui/dialog';
import AdminLayout from '@/components/admin/AdminLayout';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Lead {
  id: string;
  ref_code: string;
  type: string;
  source: string;
  status: string;
  name: string;
  phone: string;
  email: string | null;
  service: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  has_attachments: boolean;
  attachment_count: number;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

const statusConfig: Record<string, { label: string; color: string; icon: typeof Clock }> = {
  nou: { label: 'Nou', color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
  in_lucru: { label: 'În lucru', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  oferta_trimisa: { label: 'Ofertă trimisă', color: 'bg-purple-100 text-purple-800', icon: Mail },
  finalizat: { label: 'Finalizat', color: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  anulat: { label: 'Anulat', color: 'bg-red-100 text-red-800', icon: XCircle },
};

const typeLabels: Record<string, string> = {
  'contact': 'Contact',
  'rca-foto': 'RCA Foto',
  'daune': 'Daune',
  'whatsapp': 'WhatsApp',
};

export default function Dashboard() {
  const { toast } = useToast();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast({ title: 'Eroare', description: 'Nu am putut încărca lead-urile.', variant: 'destructive' });
    } else {
      setLeads((data as Lead[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => { fetchLeads(); }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = !searchQuery ||
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone.includes(searchQuery) ||
        lead.ref_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.email && lead.email.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesType = typeFilter === 'all' || lead.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [leads, searchQuery, statusFilter, typeFilter]);

  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return {
      total: leads.length,
      new: leads.filter(l => l.status === 'nou').length,
      today: leads.filter(l => l.created_at.startsWith(today)).length,
      completed: leads.filter(l => l.status === 'finalizat').length,
    };
  }, [leads]);

  const openLead = (lead: Lead) => {
    setSelectedLead(lead);
    setEditNotes(lead.admin_notes || '');
    setEditStatus(lead.status);
  };

  const saveLead = async () => {
    if (!selectedLead) return;
    setSaving(true);
    const { error } = await supabase
      .from('leads')
      .update({ status: editStatus, admin_notes: editNotes })
      .eq('id', selectedLead.id);

    if (error) {
      toast({ title: 'Eroare', description: 'Nu am putut salva modificările.', variant: 'destructive' });
    } else {
      toast({ title: 'Salvat', description: 'Lead-ul a fost actualizat.' });
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, status: editStatus, admin_notes: editNotes } : l));
      setSelectedLead(null);
    }
    setSaving(false);
  };

  const exportXLSX = () => {
    const rows = filteredLeads.map(l => ({
      'Cod Ref': l.ref_code,
      'Tip': typeLabels[l.type] || l.type,
      'Status': statusConfig[l.status]?.label || l.status,
      'Nume': l.name,
      'Telefon': l.phone,
      'Email': l.email || '',
      'Serviciu': l.service || '',
      'Data preferată': l.preferred_date || '',
      'Mesaj': l.message || '',
      'Note admin': l.admin_notes || '',
      'Creat': new Date(l.created_at).toLocaleString('ro-RO'),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Leads');
    XLSX.writeFile(wb, `leads-export-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Alpha Insurance — Raport Lead-uri', 14, 20);
    doc.setFontSize(10);
    doc.text(`Generat: ${new Date().toLocaleString('ro-RO')}`, 14, 28);

    const rows = filteredLeads.map(l => [
      l.ref_code,
      typeLabels[l.type] || l.type,
      statusConfig[l.status]?.label || l.status,
      l.name,
      l.phone,
      l.service || '-',
      new Date(l.created_at).toLocaleDateString('ro-RO'),
    ]);

    autoTable(doc, {
      head: [['Ref', 'Tip', 'Status', 'Nume', 'Telefon', 'Serviciu', 'Data']],
      body: rows,
      startY: 34,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [30, 58, 95] },
    });

    doc.save(`leads-raport-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Lead-uri', value: stats.total, icon: Users, color: 'text-accent' },
            { label: 'Noi', value: stats.new, icon: AlertCircle, color: 'text-blue-600' },
            { label: 'Azi', value: stats.today, icon: TrendingUp, color: 'text-green-600' },
            { label: 'Finalizate', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600' },
          ].map(stat => (
            <Card key={stat.label} className="border-border">
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Caută după nume, telefon, cod ref..."
              className="pl-10"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <Filter className="h-4 w-4 mr-1" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toate statusurile</SelectItem>
              {Object.entries(statusConfig).map(([key, cfg]) => (
                <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toate tipurile</SelectItem>
              {Object.entries(typeLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={fetchLeads}>
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={exportXLSX}>
              <Download className="h-4 w-4 mr-1" /> XLSX
            </Button>
            <Button variant="outline" size="sm" onClick={exportPDF}>
              <Download className="h-4 w-4 mr-1" /> PDF
            </Button>
          </div>
        </div>

        {/* Leads Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : filteredLeads.length === 0 ? (
          <Card className="border-border">
            <CardContent className="p-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nu există lead-uri {searchQuery ? 'care să corespundă căutării' : 'încă'}.</p>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 font-medium text-muted-foreground">Ref</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Tip</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Nume</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Telefon</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden lg:table-cell">Serviciu</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden sm:table-cell">Data</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Acțiuni</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map(lead => {
                    const sc = statusConfig[lead.status] || statusConfig.nou;
                    return (
                      <tr key={lead.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td className="p-3 font-mono text-xs text-accent">{lead.ref_code}</td>
                        <td className="p-3">
                          <Badge variant="secondary" className="text-xs">{typeLabels[lead.type] || lead.type}</Badge>
                        </td>
                        <td className="p-3 font-medium text-foreground">{lead.name}</td>
                        <td className="p-3 hidden md:table-cell">
                          <a href={`tel:${lead.phone}`} className="text-accent hover:underline">{lead.phone}</a>
                        </td>
                        <td className="p-3 hidden lg:table-cell text-muted-foreground">{lead.service || '-'}</td>
                        <td className="p-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${sc.color}`}>
                            {sc.label}
                          </span>
                        </td>
                        <td className="p-3 hidden sm:table-cell text-muted-foreground text-xs">
                          {new Date(lead.created_at).toLocaleDateString('ro-RO')}
                        </td>
                        <td className="p-3">
                          <Button variant="ghost" size="sm" onClick={() => openLead(lead)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Lead Detail Dialog */}
        <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-heading">
                Lead: {selectedLead?.ref_code}
              </DialogTitle>
              <DialogDescription>
                {selectedLead && typeLabels[selectedLead.type]} — {selectedLead && new Date(selectedLead.created_at).toLocaleString('ro-RO')}
              </DialogDescription>
            </DialogHeader>
            {selectedLead && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs uppercase mb-1">Nume</p>
                    <p className="font-medium text-foreground">{selectedLead.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase mb-1">Telefon</p>
                    <a href={`tel:${selectedLead.phone}`} className="font-medium text-accent hover:underline">{selectedLead.phone}</a>
                  </div>
                  {selectedLead.email && (
                    <div className="col-span-2">
                      <p className="text-muted-foreground text-xs uppercase mb-1">Email</p>
                      <a href={`mailto:${selectedLead.email}`} className="text-accent hover:underline">{selectedLead.email}</a>
                    </div>
                  )}
                  {selectedLead.service && (
                    <div>
                      <p className="text-muted-foreground text-xs uppercase mb-1">Serviciu</p>
                      <p className="text-foreground">{selectedLead.service}</p>
                    </div>
                  )}
                  {selectedLead.preferred_date && (
                    <div>
                      <p className="text-muted-foreground text-xs uppercase mb-1">Data preferată</p>
                      <p className="text-foreground">{new Date(selectedLead.preferred_date).toLocaleDateString('ro-RO')}</p>
                    </div>
                  )}
                  {selectedLead.has_attachments && (
                    <div>
                      <p className="text-muted-foreground text-xs uppercase mb-1">Atașamente</p>
                      <Badge variant="secondary">{selectedLead.attachment_count} fișiere (trimise pe email)</Badge>
                    </div>
                  )}
                </div>

                {selectedLead.message && (
                  <div>
                    <p className="text-muted-foreground text-xs uppercase mb-1">Mesaj</p>
                    <p className="text-sm text-foreground bg-muted p-3 rounded-lg">{selectedLead.message}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-muted-foreground text-xs uppercase">Status</p>
                  <Select value={editStatus} onValueChange={setEditStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(statusConfig).map(([key, cfg]) => (
                        <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <p className="text-muted-foreground text-xs uppercase">Note admin</p>
                  <Textarea
                    value={editNotes}
                    onChange={e => setEditNotes(e.target.value)}
                    placeholder="Adaugă notițe interne..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedLead(null)}>Anulează</Button>
                  <Button onClick={saveLead} disabled={saving} className="gradient-accent">
                    {saving ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
                    Salvează
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
