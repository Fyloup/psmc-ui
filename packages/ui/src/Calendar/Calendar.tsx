import { ChevronLeft, ChevronRight } from "@fyloup/psmc-icons";
import type { DateDuration } from "@internationalized/date";
import {
  Calendar as AriaCalendar,
  type CalendarProps as AriaCalendarProps,
  RangeCalendar as AriaRangeCalendar,
  type RangeCalendarProps as AriaRangeCalendarProps,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  composeRenderProps,
  type DateValue,
  Heading,
} from "react-aria-components";
import { IconButton } from "../IconButton/IconButton.tsx";
import { joinClasses } from "../shared/classes.ts";

// Calendar, RangeCalendar, CalendarGrid and CalendarCell are React Aria's components with their props unchanged
// (design.md P3, P6). psmc-ui adds no visual prop: the width, the day states and the range band come from the
// stylesheet and React Aria's data attributes.

export type CalendarProps<T extends DateValue> = AriaCalendarProps<T>;
export type RangeCalendarProps<T extends DateValue> = AriaRangeCalendarProps<T>;

// One month: its weekday row and its days. Several months are rendered side by side with an offset.
function CalendarMonth(props: { offset?: DateDuration }) {
  return (
    <CalendarGrid className="psmc-ui-calendar__grid" offset={props.offset}>
      <CalendarGridHeader>
        {(day) => (
          <CalendarHeaderCell className="psmc-ui-calendar__weekday psmc-ui-text-overline">
            {day}
          </CalendarHeaderCell>
        )}
      </CalendarGridHeader>
      <CalendarGridBody>
        {(date) => (
          <CalendarCell date={date} className="psmc-ui-calendar__cell">
            {({ formattedDate }) => (
              <span className="psmc-ui-calendar__day psmc-ui-text-calendar-day">
                {formattedDate}
              </span>
            )}
          </CalendarCell>
        )}
      </CalendarGridBody>
    </CalendarGrid>
  );
}

// One entry per visible month. Month 0 is the first; later months are offset by their index.
function monthsList(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: `month-${index + 1}`,
    offset: index > 0 ? { months: index } : undefined,
  }));
}

// The month heading between the previous and next buttons, then the months.
function CalendarBody(props: { months: number }) {
  return (
    <>
      <div className="psmc-ui-calendar__header">
        <IconButton
          slot="previous"
          variant="tertiary"
          size="sm"
          label="Previous month"
        >
          <ChevronLeft aria-hidden="true" />
        </IconButton>
        <Heading className="psmc-ui-calendar__heading psmc-ui-text-body" />
        <IconButton slot="next" variant="tertiary" size="sm" label="Next month">
          <ChevronRight aria-hidden="true" />
        </IconButton>
      </div>
      <div className="psmc-ui-calendar__months">
        {monthsList(props.months).map((month) => (
          <CalendarMonth key={month.id} offset={month.offset} />
        ))}
      </div>
    </>
  );
}

export function Calendar<T extends DateValue>(props: CalendarProps<T>) {
  const { className, visibleDuration, ...rest } = props;
  const months = visibleDuration?.months ?? 1;
  return (
    <AriaCalendar
      {...rest}
      visibleDuration={visibleDuration}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-calendar",
          months > 1 && "psmc-ui-calendar--multi",
          custom,
        ),
      )}
    >
      <CalendarBody months={months} />
    </AriaCalendar>
  );
}

// A range: the days between the two ends sit on one brand-soft band, and the ends are brand circles (design.md P6).
export function RangeCalendar<T extends DateValue>(
  props: RangeCalendarProps<T>,
) {
  const { className, visibleDuration, ...rest } = props;
  const months = visibleDuration?.months ?? 1;
  return (
    <AriaRangeCalendar
      {...rest}
      visibleDuration={visibleDuration}
      className={composeRenderProps(className, (custom) =>
        joinClasses(
          "psmc-ui-calendar",
          "psmc-ui-calendar--range",
          months > 1 && "psmc-ui-calendar--multi",
          custom,
        ),
      )}
    >
      <CalendarBody months={months} />
    </AriaRangeCalendar>
  );
}
