import {
  Button,
  Cell,
  Checkbox,
  Column,
  DatePicker,
  Dialog,
  DialogTrigger,
  Form,
  Modal,
  Row,
  Select,
  SelectItem,
  StatusBadge,
  Switch,
  Tab,
  TabList,
  Table,
  TableBody,
  TableHeader,
  TabPanel,
  Tabs,
  TextField,
} from "@fyloup/psmc-ui";
import { type FormEvent, useEffect, useState } from "react";

const TOPICS = [
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
  { id: "research", label: "Research" },
];

const PROJECTS = [
  {
    id: "design",
    name: "Design system",
    status: "success",
    statusLabel: "Live",
    budget: 18000,
  },
  {
    id: "hr",
    name: "HR portal",
    status: "warning",
    statusLabel: "At risk",
    budget: 42500,
  },
  {
    id: "mobile",
    name: "Mobile app",
    status: "info",
    statusLabel: "In review",
    budget: 9800,
  },
  {
    id: "legacy",
    name: "Legacy migration",
    status: "danger",
    statusLabel: "Blocked",
    budget: 61200,
  },
] as const;

const BUDGET = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

interface Sort {
  column: string;
  direction: "ascending" | "descending";
}

// The app sorts the rows (psmc-ui does not): the Budget header sets the sort, and the rows follow it.
function sortProjects(sort: Sort | undefined) {
  if (!sort) return PROJECTS;
  const direction = sort.direction === "ascending" ? 1 : -1;
  return [...PROJECTS].sort((a, b) => (a.budget - b.budget) * direction);
}

interface Submission {
  name: string;
  topic: string;
  start: string;
  subscribe: boolean;
}

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [submitted, setSubmitted] = useState<Submission | null>(null);
  const [sort, setSort] = useState<Sort>();

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light",
    );
  }, [isDark]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topicId = String(data.get("topic"));
    setSubmitted({
      name: String(data.get("name")),
      topic: TOPICS.find((topic) => topic.id === topicId)?.label ?? topicId,
      start: String(data.get("start")),
      subscribe: data.get("subscribe") === "on",
    });
  }

  return (
    <main className="psmc-ui-example psmc-ui-grid-bg">
      <header className="psmc-ui-example__header">
        <h1 className="psmc-ui-text-title">psmc-ui example</h1>
        <Switch isSelected={isDark} onChange={setIsDark}>
          Dark theme
        </Switch>
      </header>

      <section className="psmc-ui-example__section">
        <Form
          title="Request access"
          intro="Fill in the fields and submit the form. React Aria blocks the submit until the required fields are filled."
          actions={
            <Button type="submit" variant="primary">
              Request access
            </Button>
          }
          onSubmit={handleSubmit}
        >
          <TextField name="name" label="Name" isRequired />
          <Select
            name="topic"
            label="Topic"
            placeholder="Choose a topic"
            isRequired
          >
            {TOPICS.map((topic) => (
              <SelectItem key={topic.id} id={topic.id}>
                {topic.label}
              </SelectItem>
            ))}
          </Select>
          <DatePicker name="start" label="Start date" isRequired />
          <Checkbox name="subscribe">Send me product updates</Checkbox>
        </Form>
        {submitted ? (
          <p role="status" className="psmc-ui-text-body">
            Submitted: name {submitted.name}, topic {submitted.topic}, start
            date {submitted.start}, product updates{" "}
            {submitted.subscribe ? "on" : "off"}.
          </p>
        ) : null}
      </section>

      <section className="psmc-ui-example__section">
        <DialogTrigger>
          <Button variant="tertiary">About this form</Button>
          <Modal>
            <Dialog
              title="About this form"
              actions={
                <Button variant="secondary" slot="close">
                  Close
                </Button>
              }
            >
              The name and topic are required. The updates option is optional.
            </Dialog>
          </Modal>
        </DialogTrigger>
      </section>

      <section className="psmc-ui-example__section">
        <Table
          aria-label="Projects"
          sortDescriptor={sort}
          onSortChange={(next) =>
            setSort({
              column: String(next.column),
              direction: next.direction ?? "ascending",
            })
          }
        >
          <TableHeader>
            <Column id="name" isRowHeader>
              Project
            </Column>
            <Column id="status">Status</Column>
            <Column id="budget" align="end" allowsSorting>
              Budget
            </Column>
          </TableHeader>
          <TableBody items={sortProjects(sort)}>
            {(project) => (
              <Row id={project.id}>
                <Cell>{project.name}</Cell>
                <Cell>
                  <StatusBadge status={project.status}>
                    {project.statusLabel}
                  </StatusBadge>
                </Cell>
                <Cell align="end">{BUDGET.format(project.budget)}</Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      </section>

      <section className="psmc-ui-example__section">
        <Tabs defaultSelectedKey="overview">
          <TabList aria-label="Project views">
            <Tab id="overview">Overview</Tab>
            <Tab id="activity">Activity</Tab>
            <Tab id="settings">Settings</Tab>
          </TabList>
          <TabPanel id="overview">
            <p className="psmc-ui-text-body">
              The overview shows the current state of the project.
            </p>
          </TabPanel>
          <TabPanel id="activity">
            <p className="psmc-ui-text-body">Recent changes appear here.</p>
          </TabPanel>
          <TabPanel id="settings">
            <p className="psmc-ui-text-body">Project settings appear here.</p>
          </TabPanel>
        </Tabs>
      </section>
    </main>
  );
}
