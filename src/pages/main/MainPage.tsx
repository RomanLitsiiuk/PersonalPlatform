import { cvData } from '@/data/cv';
import { ContactModal } from '@/components/forms/ContactModal';
import {
  Page,
  Hero,
  Name,
  Title,
  Meta,
  MetaItem,
  MetaLink,
  Section,
  SectionTitle,
  Description,
  SkillTags,
  SkillTag,
  ExperienceCard,
  ExperienceHeader,
  ExperienceRole,
  ExperienceCompany,
  ExperienceMeta,
  ExperiencePeriod,
  ExperienceLocation,
  ExperienceType,
  ExperienceList,
  ExperienceItem,
  ExperienceStack,
  StackTag,
  EducationCard,
  EducationDegree,
  EducationInstitution,
  EducationDetails,
  EducationMeta,
  CertificateItem,
  CertificateName,
  CertificateIssuer,
  LanguageItem,
  ContactSection,
} from './MainPage.styles';
import { Mail, MapPin, Phone } from 'lucide-react';

export function MainPage() {
  return (
    <Page>
      <Hero>
        <Name>{cvData.name}</Name>
        <Title>{cvData.title}</Title>
        <Meta>
          <MetaItem>
            <Mail size={14} />
            <MetaLink href={`mailto:${cvData.email}`}>{cvData.email}</MetaLink>
          </MetaItem>
          <MetaItem>
            <Phone size={14} />
            {cvData.phone.join(', ')}
          </MetaItem>
          <MetaItem>
            <MapPin size={14} />
            {cvData.location}
          </MetaItem>
          <MetaItem>
            <MetaLink href={cvData.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </MetaLink>
          </MetaItem>
          <MetaItem>{cvData.nationality}</MetaItem>
        </Meta>
      </Hero>

      <Section>
        <SectionTitle>Profile</SectionTitle>
        <Description>{cvData.profile}</Description>
      </Section>

      <Section>
        <SectionTitle>Core Tech</SectionTitle>
        <SkillTags>
          {cvData.coreTech.map((tech) => (
            <SkillTag key={tech}>{tech}</SkillTag>
          ))}
        </SkillTags>
      </Section>

      <Section>
        <SectionTitle>Professional Experience</SectionTitle>
        {cvData.experience.map((job) => (
          <ExperienceCard key={`${job.company}-${job.period}`}>
            <ExperienceHeader>
              <div>
                <ExperienceRole>{job.role}</ExperienceRole>
                <ExperienceCompany>{job.company}</ExperienceCompany>
              </div>
              <ExperienceMeta>
                <ExperiencePeriod>{job.period}</ExperiencePeriod>
                <ExperienceLocation>{job.location}</ExperienceLocation>
              </ExperienceMeta>
            </ExperienceHeader>
            <ExperienceType>{job.type}</ExperienceType>
            <ExperienceList>
              {job.highlights.map((h, i) => (
                <ExperienceItem key={i}>{h}</ExperienceItem>
              ))}
            </ExperienceList>
            <ExperienceStack>
              {job.stack.map((tech) => (
                <StackTag key={tech}>{tech}</StackTag>
              ))}
            </ExperienceStack>
          </ExperienceCard>
        ))}
      </Section>

      <Section>
        <SectionTitle>Education</SectionTitle>
        <EducationCard>
          <EducationDegree>{cvData.education.degree}</EducationDegree>
          <EducationInstitution>{cvData.education.institution}</EducationInstitution>
          <EducationDetails>{cvData.education.details}</EducationDetails>
          <EducationMeta>
            {cvData.education.period} • {cvData.education.location}
          </EducationMeta>
        </EducationCard>
      </Section>

      <Section>
        <SectionTitle>Certificates</SectionTitle>
        {cvData.certificates.map((cert) => (
          <CertificateItem key={`${cert.issuer}-${cert.name}`}>
            <CertificateName>{cert.name}</CertificateName>
            <CertificateIssuer>— {cert.issuer}</CertificateIssuer>
          </CertificateItem>
        ))}
      </Section>

      <Section>
        <SectionTitle>Skills</SectionTitle>
        <SkillTags>
          {cvData.skills.map((skill) => (
            <SkillTag key={skill}>{skill}</SkillTag>
          ))}
        </SkillTags>
      </Section>

      <Section>
        <SectionTitle>Languages</SectionTitle>
        <p>
          {cvData.languages.map((lang) => (
            <LanguageItem key={lang.name}>
              {lang.name} ({lang.level})
            </LanguageItem>
          ))}
        </p>
      </Section>

      <Section>
        <SectionTitle>Summary</SectionTitle>
        <Description>{cvData.summary}</Description>
      </Section>

      <ContactSection>
        <ContactModal />
      </ContactSection>
    </Page>
  );
}
