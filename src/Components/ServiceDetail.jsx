import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
 // Assuming your services data is in a data folder

function ServiceDetail() {
  const { serviceId } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchService = () => {
      try {
        const foundService = servicesData.find(s => s.id.toString() === serviceId);
        
        if (!foundService) {
          navigate('/not-found', { replace: true });
          return;
        }
        
        setService(foundService);
        setError(null);
      } catch (err) {
        setError('Failed to load service');
        console.error('Error fetching service:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [serviceId, navigate]);

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!service) return null;

  return (
    <div className="service-detail container">
      <h1 className="service-title">{service.name}</h1>
      <p className="service-description">{service.description}</p>
      
      {service.category && (
        <div className="service-category">
          Category: {service.category === 'it' ? 'Technology' : 'Business Strategy'}
        </div>
      )}
      
      {/* Add more service details as needed */}
    </div>
  );
}

export default ServiceDetail;