import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';

export const PageSEO = ({ title, description, noIndex = false }) => (
    <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {noIndex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
);

PageSEO.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    noIndex: PropTypes.bool,
};
