import { useState } from 'react';
import DevicePreview from '../DevicePreview';
import type { DeviceBreakpoint } from '@shared/schema';

export default function DevicePreviewExample() {
  const [currentDevice, setCurrentDevice] = useState<DeviceBreakpoint>('desktop');
  
  // Mock CV presentation content
  const mockContent = `
    <div style="font-family: 'Inter', sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
      <header style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #4285F4; margin-bottom: 10px;">John Anderson</h1>
        <h2 style="color: #666; font-weight: 400; margin-bottom: 15px;">Senior Software Engineer</h2>
        <p style="color: #888;">San Francisco, CA | john.anderson@email.com | (555) 123-4567</p>
      </header>
      
      <section style="margin-bottom: 25px;">
        <h3 style="color: #34A853; border-bottom: 2px solid #34A853; padding-bottom: 5px;">Experience</h3>
        <div style="margin-top: 15px;">
          <h4 style="color: #333; margin-bottom: 5px;">Tech Lead - Google</h4>
          <p style="color: #666; font-size: 14px; margin-bottom: 10px;">2020 - Present</p>
          <ul style="color: #555; line-height: 1.6;">
            <li>Led cross-functional team of 8 engineers</li>
            <li>Improved system performance by 40%</li>
            <li>Implemented CI/CD pipelines</li>
          </ul>
        </div>
      </section>
      
      <section>
        <h3 style="color: #34A853; border-bottom: 2px solid #34A853; padding-bottom: 5px;">Skills</h3>
        <div style="margin-top: 15px; display: flex; flex-wrap: wrap; gap: 10px;">
          <span style="background: #4285F4; color: white; padding: 5px 12px; border-radius: 15px; font-size: 12px;">React</span>
          <span style="background: #4285F4; color: white; padding: 5px 12px; border-radius: 15px; font-size: 12px;">TypeScript</span>
          <span style="background: #4285F4; color: white; padding: 5px 12px; border-radius: 15px; font-size: 12px;">Node.js</span>
        </div>
      </section>
    </div>
  `;

  return (
    <DevicePreview
      content={mockContent}
      currentDevice={currentDevice}
      onDeviceChange={setCurrentDevice}
    />
  );
}