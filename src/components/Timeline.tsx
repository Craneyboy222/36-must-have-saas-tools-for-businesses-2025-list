import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <ul className="timeline">
      {events.map((event, index) => (
        <li key={index} className="mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0 mr-4">
              <span className="block h-8 w-8 rounded-full bg-blue-500" aria-hidden="true"></span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{event.title}</h3>
              <time dateTime={event.date} className="block text-sm text-gray-500">
                {event.date}
              </time>
              <p className="mt-1 text-sm text-gray-700">{event.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;
