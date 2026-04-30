import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const company = formData.get('company');
    const service = formData.get('service');
    const message = formData.get('message');
    
    if (!firstName || !lastName || !email || !message) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Please fill in all required fields.' 
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    console.log('New quote request:', {
      firstName,
      lastName,
      email,
      company,
      service,
      message,
      timestamp: new Date().toISOString(),
    });

    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Thank you! We will contact you within 24 hours.' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error handling contact form:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
