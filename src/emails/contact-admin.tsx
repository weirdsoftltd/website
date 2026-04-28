import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components"

type ContactAdminEmailProps = {
  name: string
  email: string
  subject?: string
  message: string
}

const ContactAdminEmail = ({
  name,
  email,
  subject,
  message,
}: ContactAdminEmailProps) => (
  <Html>
    <Head />
    <Preview>New contact form submission from {name}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={heading}>New Contact Form Submission</Heading>
        <Text style={subtitle}>
          Someone filled out the contact form on weirdsoft.co.uk
        </Text>
        <Hr style={hr} />
        <Section>
          <Text style={label}>Name</Text>
          <Text style={value}>{name}</Text>
          <Text style={label}>Email</Text>
          <Text style={value}>{email}</Text>
          {subject && (
            <>
              <Text style={label}>Subject</Text>
              <Text style={value}>{subject}</Text>
            </>
          )}
          <Text style={label}>Message</Text>
          <Text style={value}>{message}</Text>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>
          weirdsoft.co.uk — Weirdsoft LTD
        </Text>
      </Container>
    </Body>
  </Html>
)

export default ContactAdminEmail

const main = {
  backgroundColor: "#0a0a0a",
  color: "#fafafa",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  padding: "40px 0",
}

const container = {
  maxWidth: "560px",
  margin: "0 auto",
  padding: "20px",
}

const heading = {
  fontSize: "24px",
  fontWeight: "800",
  textTransform: "uppercase" as const,
  letterSpacing: "0.05em",
  margin: "0 0 8px",
  color: "#fafafa",
}

const subtitle = {
  fontSize: "14px",
  color: "#a1a1aa",
  margin: "0 0 24px",
}

const label = {
  fontSize: "11px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.1em",
  color: "#a1a1aa",
  margin: "16px 0 4px",
}

const value = {
  fontSize: "15px",
  color: "#fafafa",
  margin: "0 0 4px",
  lineHeight: "1.5",
}

const hr = {
  borderColor: "#27272a",
  margin: "24px 0",
}

const footer = {
  fontSize: "12px",
  color: "#52525b",
  margin: "0",
}
