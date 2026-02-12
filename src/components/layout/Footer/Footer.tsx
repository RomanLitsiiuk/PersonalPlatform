import { Shield, Code2, BookOpen } from 'lucide-react';
import {
  FooterWrapper,
  FooterInner,
  FooterGrid,
  FooterSection,
  SectionTitle,
  SectionList,
  SectionItem,
  LinkParagraph,
  Copyright,
} from './Footer.styles';

const bestPractices = [
  'Semantic HTML & accessibility (ARIA, focus management)',
  'TypeScript for type safety and maintainability',
  'Component composition over prop drilling',
  'Automated testing (unit, integration, E2E)',
  'Performance: code splitting, lazy loading, memoization',
];

const linksPlaceholder = [
  'Links section — connect your portfolio, GitHub, blog, or other resources here.',
  'Placeholder for external references and project showcases.',
];

export function Footer() {
  return (
    <FooterWrapper>
      <FooterInner>
        <FooterGrid>
          <FooterSection>
            <SectionTitle>
              <Shield size={16} aria-hidden />
              Best practices
            </SectionTitle>
            <SectionList>
              {bestPractices.map((item) => (
                <SectionItem key={item}>{item}</SectionItem>
              ))}
            </SectionList>
          </FooterSection>

          <FooterSection>
            <SectionTitle>
              <Code2 size={16} aria-hidden />
              Tech & stack
            </SectionTitle>
            <SectionList>
              <SectionItem>React, TypeScript, React Native</SectionItem>
              <SectionItem>Redux, RxJS, WebSockets/SSE</SectionItem>
              <SectionItem>Cypress, Detox, REST APIs</SectionItem>
            </SectionList>
          </FooterSection>

          <FooterSection>
            <SectionTitle>
              <BookOpen size={16} aria-hidden />
              Links
            </SectionTitle>
            {linksPlaceholder.map((text, i) => (
              <LinkParagraph key={i}>{text}</LinkParagraph>
            ))}
          </FooterSection>
        </FooterGrid>

        <Copyright>
          © {new Date().getFullYear()} Personal Platform. Built with React & TypeScript.
        </Copyright>
      </FooterInner>
    </FooterWrapper>
  );
}
