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

type ContactAutoReplyEmailProps = {
  name: string
}

const ContactAutoReplyEmail = ({ name }: ContactAutoReplyEmailProps) => (
  <Html>
    <Head />
    <Preview>Thank you for reaching out — Weirdsoft</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={heading}>Thank you, {name}.</Heading>
        <Text style={paragraph}>
          We've received your message and will get back to you within 24 hours.
        </Text>
        <Text style={paragraph}>
          Our team typically responds faster during UK business hours (Mon–Fri,
          9am–6pm). If your matter is urgent, feel free to give us a call.
        </Text>
        <Hr style={hr} />
        <Section>
          <Text style={signoff}>Best regards,</Text>
          <Text style={signoff}>The Weirdsoft Team</Text>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>
          Weirdsoft LTD — 2 Frederick St, London WC1X 0ND
        </Text>
      </Container>
    </Body>
  </Html>
)

export default ContactAutoReplyEmail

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
  fontSize: "28px",
  fontWeight: "800",
  textTransform: "uppercase" as const,
  letterSpacing: "0.02em",
  margin: "0 0 16px",
  color: "#fafafa",
}

const paragraph = {
  fontSize: "15px",
  color: "#d4d4d8",
  lineHeight: "1.6",
  margin: "0 0 12px",
}

const hr = {
  borderColor: "#27272a",
  margin: "24px 0",
}

const signoff = {
  fontSize: "14px",
  color: "#fafafa",
  margin: "0 0 2px",
}

const footer = {
  fontSize: "12px",
  color: "#52525b",
  margin: "0",
}
