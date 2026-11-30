import {
  Button,
  Checkbox,
  Dialog,
  DialogTrigger,
  Form,
  Modal,
  Select,
  SelectItem,
  Switch,
  Tab,
  TabList,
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

interface Submission {
  name: string;
  topic: string;
  subscribe: boolean;
}

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [submitted, setSubmitted] = useState<Submission | null>(null);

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
          <Checkbox name="subscribe">Send me product updates</Checkbox>
        </Form>
        {submitted ? (
          <p role="status" className="psmc-ui-text-body">
            Submitted: name {submitted.name}, topic {submitted.topic}, product
            updates {submitted.subscribe ? "on" : "off"}.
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
