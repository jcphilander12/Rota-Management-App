import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { getTemplateInitializationStatus } from '../utils/initializeTemplates';

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22,4 12,14.01 9,11.01"></polyline>
  </svg>
);

const AlertCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

export default function TemplateStatusCard() {
  const [status, setStatus] = useState({
    isInitialized: false,
    locationCount: 0,
    locationsWithTemplates: [] as string[],
    locationsWithoutTemplates: [] as string[]
  });

  useEffect(() => {
    loadStatus();

    // Listen for template updates
    const handleTemplateUpdate = () => {
      loadStatus();
    };

    window.addEventListener('weeklyTemplatesUpdated', handleTemplateUpdate);

    return () => {
      window.removeEventListener('weeklyTemplatesUpdated', handleTemplateUpdate);
    };
  }, []);

  const loadStatus = () => {
    const currentStatus = getTemplateInitializationStatus();
    setStatus(currentStatus);
  };

  const coveragePercentage = status.locationCount > 0
    ? Math.round((status.locationsWithTemplates.length / status.locationCount) * 100)
    : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {status.isInitialized ? (
                <>
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Template Coverage
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  Template Coverage
                </>
              )}
            </CardTitle>
            <CardDescription>
              {status.isInitialized
                ? 'All locations have templates'
                : `${status.locationsWithoutTemplates.length} location${status.locationsWithoutTemplates.length !== 1 ? 's' : ''} need${status.locationsWithoutTemplates.length === 1 ? 's' : ''} templates`}
            </CardDescription>
          </div>
          <Badge variant={status.isInitialized ? 'default' : 'secondary'}>
            {coveragePercentage}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Coverage</span>
            <span className="font-medium">
              {status.locationsWithTemplates.length} / {status.locationCount} locations
            </span>
          </div>
          <Progress value={coveragePercentage} className="h-2" />
        </div>

        {status.locationsWithoutTemplates.length > 0 && (
          <div className="pt-2 border-t">
            <p className="text-sm text-gray-600 mb-2">
              Missing templates for:
            </p>
            <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
              {status.locationsWithoutTemplates.slice(0, 10).map(location => (
                <Badge key={location} variant="outline" className="text-xs">
                  {location}
                </Badge>
              ))}
              {status.locationsWithoutTemplates.length > 10 && (
                <Badge variant="outline" className="text-xs">
                  +{status.locationsWithoutTemplates.length - 10} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {status.isInitialized && (
          <div className="pt-2 border-t">
            <p className="text-sm text-green-700 flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              All {status.locationCount} locations have templates configured
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
