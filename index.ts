import { DateTime } from 'luxon';

declare module 'luxon' {
  export interface DateTime {
    diffAbsDays(otherDateTime: DateTime): number;
    diffNowAbsDays(): number;
  }
}

DateTime.prototype.diffAbsDays = function (otherDateTime: DateTime): number {
  const _self = this as DateTime;
  return Math.abs(
    _self.startOf('day').diff(otherDateTime.startOf('day'), 'days').days,
  );
};

DateTime.prototype.diffNowAbsDays = function (): number {
  const _self = this as DateTime;
  return _self.diffAbsDays(DateTime.now());
}
