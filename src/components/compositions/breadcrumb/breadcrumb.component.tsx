// Dependencies
import { FunctionComponent } from 'react';

// Types
import { BreadcrumbProps } from './breadcrumb.types';

// Styles
import {
  Content,
  Container,
  ContentWrapper,
  HomeIcon,
  Name,
} from './breadcrumb.styles';

export const Breadcrumb: FunctionComponent<BreadcrumbProps> = ({
  icon,
  arrow,
  category,
  categorySlug,
  product,
}) => {
  return (
    <Container>
      <ContentWrapper>
        <HomeIcon href="/">
          <img src={icon} />
        </HomeIcon>

        <img src={arrow} alt="" />

        <Content hasProduct={!!category && !!product}>
          {!!category && !!product && (
            <a href={`/${categorySlug}`}>{category}</a>
          )}

          {!!category && !product && <Name>{category}</Name>}
        </Content>

        {!!product && <img src={arrow} alt="" />}

        <Content hasProduct={!!category && !!product}>
          <Name>{product}</Name>
        </Content>
      </ContentWrapper>
    </Container>
  );
};
