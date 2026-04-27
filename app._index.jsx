import { Page, Layout, Card, Button } from "@shopify/polaris";
import { useNavigate } from "@remix-run/react";

export default function AppIndex() {
  const navigate = useNavigate();
  
  return (
    <Page title="Nexi Automation">
      <Layout>
        <Layout.Section>
          <Card>
            <div style={{ display: 'flex', gap: '16px', padding: '32px' }}>
              <Button
                size="large"
                primary
                fullWidth
                onClick={() => navigate('/app/seo')}
              >
                SEO Automation
              </Button>
              <Button
                size="large"
                primary
                fullWidth
                onClick={() => navigate('/app/pricing')}
              >
                Pricing Automation
              </Button>
            </div>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}