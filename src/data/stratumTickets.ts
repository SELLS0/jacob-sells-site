export type PendingTicket = {
  id: string;
  jobNumber: string;
  jobName: string;
  date: string;
  vendor: string;
  material: string;
  qty: number;
  unit: string;
  ticketNumber: string;
  confidence: number;
};

export const pendingTickets: PendingTicket[] = [
  {
    id: "t1",
    jobNumber: "2043",
    jobName: "Cedar Ridge Apartments",
    date: "07/14",
    vendor: "Cadman Materials",
    material: "3/4\" Crushed Rock",
    qty: 22.4,
    unit: "tons",
    ticketNumber: "88213",
    confidence: 98,
  },
  {
    id: "t2",
    jobNumber: "1957",
    jobName: "Overlake Bridge Repair",
    date: "07/14",
    vendor: "Lakeside Aggregate",
    material: "Pea Gravel",
    qty: 18.0,
    unit: "tons",
    ticketNumber: "44092",
    confidence: 95,
  },
  {
    id: "t3",
    jobNumber: "2101",
    jobName: "Renton Transit Hub",
    date: "07/15",
    vendor: "Cadman Materials",
    material: "Ready-Mix Concrete",
    qty: 9.5,
    unit: "yd³",
    ticketNumber: "88240",
    confidence: 91,
  },
  {
    id: "t4",
    jobNumber: "2043",
    jobName: "Cedar Ridge Apartments",
    date: "07/15",
    vendor: "Stoneway Supply",
    material: "Sand, Fine",
    qty: 14.2,
    unit: "tons",
    ticketNumber: "12309",
    confidence: 89,
  },
  {
    id: "t5",
    jobNumber: "1957",
    jobName: "Overlake Bridge Repair",
    date: "07/16",
    vendor: "Lakeside Aggregate",
    material: "Riprap, Class II",
    qty: 31.6,
    unit: "tons",
    ticketNumber: "44118",
    confidence: 97,
  },
];
