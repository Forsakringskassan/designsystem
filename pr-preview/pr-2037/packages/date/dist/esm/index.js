function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var dayjs_min$1 = {exports: {}};

var dayjs_min = dayjs_min$1.exports;

var hasRequiredDayjs_min;

function requireDayjs_min () {
	if (hasRequiredDayjs_min) return dayjs_min$1.exports;
	hasRequiredDayjs_min = 1;
	(function (module, exports) {
		!function(t,e){module.exports=e();}(dayjs_min,(function(){var t=1e3,e=6e4,n=36e5,r="millisecond",i="second",s="minute",u="hour",a="day",o="week",c="month",f="quarter",h="year",d="date",l="Invalid Date",$=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,y=/\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,M={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return "["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},m=function(t,e,n){var r=String(t);return !r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},v={s:m,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),i=n%60;return (e<=0?"+":"-")+m(r,2,"0")+":"+m(i,2,"0")},m:function t(e,n){if(e.date()<n.date())return -t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),i=e.clone().add(r,c),s=n-i<0,u=e.clone().add(r+(s?-1:1),c);return +(-(r+(n-i)/(s?i-u:u-i))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return {M:c,y:h,w:o,d:a,D:d,h:u,m:s,s:i,ms:r,Q:f}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},g="en",D={};D[g]=M;var p="$isDayjsObject",S=function(t){return t instanceof _||!(!t||!t[p])},w=function t(e,n,r){var i;if(!e)return g;if("string"==typeof e){var s=e.toLowerCase();D[s]&&(i=s),n&&(D[s]=n,i=s);var u=e.split("-");if(!i&&u.length>1)return t(u[0])}else {var a=e.name;D[a]=e,i=a;}return !r&&i&&(g=i),i||!r&&g},O=function(t,e){if(S(t))return t.clone();var n="object"==typeof e?e:{};return n.date=t,n.args=arguments,new _(n)},b=v;b.l=w,b.i=S,b.w=function(t,e){return O(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var _=function(){function M(t){this.$L=w(t.locale,null,true),this.parse(t),this.$x=this.$x||t.x||{},this[p]=true;}var m=M.prototype;return m.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(b.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match($);if(r){var i=r[2]-1||0,s=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)}}return new Date(e)}(t),this.init();},m.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds();},m.$utils=function(){return b},m.isValid=function(){return !(this.$d.toString()===l)},m.isSame=function(t,e){var n=O(t);return this.startOf(e)<=n&&n<=this.endOf(e)},m.isAfter=function(t,e){return O(t)<this.startOf(e)},m.isBefore=function(t,e){return this.endOf(e)<O(t)},m.$g=function(t,e,n){return b.u(t)?this[e]:this.set(n,t)},m.unix=function(){return Math.floor(this.valueOf()/1e3)},m.valueOf=function(){return this.$d.getTime()},m.startOf=function(t,e){var n=this,r=!!b.u(e)||e,f=b.p(t),l=function(t,e){var i=b.w(n.$u?Date.UTC(n.$y,e,t):new Date(n.$y,e,t),n);return r?i:i.endOf(a)},$=function(t,e){return b.w(n.toDate()[t].apply(n.toDate("s"),(r?[0,0,0,0]:[23,59,59,999]).slice(e)),n)},y=this.$W,M=this.$M,m=this.$D,v="set"+(this.$u?"UTC":"");switch(f){case h:return r?l(1,0):l(31,11);case c:return r?l(1,M):l(0,M+1);case o:var g=this.$locale().weekStart||0,D=(y<g?y+7:y)-g;return l(r?m-D:m+(6-D),M);case a:case d:return $(v+"Hours",0);case u:return $(v+"Minutes",1);case s:return $(v+"Seconds",2);case i:return $(v+"Milliseconds",3);default:return this.clone()}},m.endOf=function(t){return this.startOf(t,false)},m.$set=function(t,e){var n,o=b.p(t),f="set"+(this.$u?"UTC":""),l=(n={},n[a]=f+"Date",n[d]=f+"Date",n[c]=f+"Month",n[h]=f+"FullYear",n[u]=f+"Hours",n[s]=f+"Minutes",n[i]=f+"Seconds",n[r]=f+"Milliseconds",n)[o],$=o===a?this.$D+(e-this.$W):e;if(o===c||o===h){var y=this.clone().set(d,1);y.$d[l]($),y.init(),this.$d=y.set(d,Math.min(this.$D,y.daysInMonth())).$d;}else l&&this.$d[l]($);return this.init(),this},m.set=function(t,e){return this.clone().$set(t,e)},m.get=function(t){return this[b.p(t)]()},m.add=function(r,f){var d,l=this;r=Number(r);var $=b.p(f),y=function(t){var e=O(l);return b.w(e.date(e.date()+Math.round(t*r)),l)};if($===c)return this.set(c,this.$M+r);if($===h)return this.set(h,this.$y+r);if($===a)return y(1);if($===o)return y(7);var M=(d={},d[s]=e,d[u]=n,d[i]=t,d)[$]||1,m=this.$d.getTime()+r*M;return b.w(m,this)},m.subtract=function(t,e){return this.add(-1*t,e)},m.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||l;var r=t||"YYYY-MM-DDTHH:mm:ssZ",i=b.z(this),s=this.$H,u=this.$m,a=this.$M,o=n.weekdays,c=n.months,f=n.meridiem,h=function(t,n,i,s){return t&&(t[n]||t(e,r))||i[n].slice(0,s)},d=function(t){return b.s(s%12||12,t,"0")},$=f||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r};return r.replace(y,(function(t,r){return r||function(t){switch(t){case "YY":return String(e.$y).slice(-2);case "YYYY":return b.s(e.$y,4,"0");case "M":return a+1;case "MM":return b.s(a+1,2,"0");case "MMM":return h(n.monthsShort,a,c,3);case "MMMM":return h(c,a);case "D":return e.$D;case "DD":return b.s(e.$D,2,"0");case "d":return String(e.$W);case "dd":return h(n.weekdaysMin,e.$W,o,2);case "ddd":return h(n.weekdaysShort,e.$W,o,3);case "dddd":return o[e.$W];case "H":return String(s);case "HH":return b.s(s,2,"0");case "h":return d(1);case "hh":return d(2);case "a":return $(s,u,true);case "A":return $(s,u,false);case "m":return String(u);case "mm":return b.s(u,2,"0");case "s":return String(e.$s);case "ss":return b.s(e.$s,2,"0");case "SSS":return b.s(e.$ms,3,"0");case "Z":return i}return null}(t)||i.replace(":","")}))},m.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},m.diff=function(r,d,l){var $,y=this,M=b.p(d),m=O(r),v=(m.utcOffset()-this.utcOffset())*e,g=this-m,D=function(){return b.m(y,m)};switch(M){case h:$=D()/12;break;case c:$=D();break;case f:$=D()/3;break;case o:$=(g-v)/6048e5;break;case a:$=(g-v)/864e5;break;case u:$=g/n;break;case s:$=g/e;break;case i:$=g/t;break;default:$=g;}return l?$:b.a($)},m.daysInMonth=function(){return this.endOf(c).$D},m.$locale=function(){return D[this.$L]},m.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=w(t,e,true);return r&&(n.$L=r),n},m.clone=function(){return b.w(this.$d,this)},m.toDate=function(){return new Date(this.valueOf())},m.toJSON=function(){return this.isValid()?this.toISOString():null},m.toISOString=function(){return this.$d.toISOString()},m.toString=function(){return this.$d.toUTCString()},M}(),Y=_.prototype;return O.prototype=Y,[["$ms",r],["$s",i],["$m",s],["$H",u],["$W",a],["$M",c],["$y",h],["$D",d]].forEach((function(t){Y[t[1]]=function(e){return this.$g(e,t[0],t[1])};})),O.extend=function(t,e){return t.$i||(t(e,_,O),t.$i=true),O},O.locale=w,O.isDayjs=S,O.unix=function(t){return O(1e3*t)},O.en=D[g],O.Ls=D,O.p={},O})); 
	} (dayjs_min$1));
	return dayjs_min$1.exports;
}

var dayjs_minExports = requireDayjs_min();
var dayjs = /*@__PURE__*/getDefaultExportFromCjs(dayjs_minExports);

var sv$1 = {exports: {}};

var sv = sv$1.exports;

var hasRequiredSv;

function requireSv () {
	if (hasRequiredSv) return sv$1.exports;
	hasRequiredSv = 1;
	(function (module, exports) {
		!function(e,t){module.exports=t(requireDayjs_min());}(sv,(function(e){function t(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var a=t(e),d={name:"sv",weekdays:"söndag_måndag_tisdag_onsdag_torsdag_fredag_lördag".split("_"),weekdaysShort:"sön_mån_tis_ons_tor_fre_lör".split("_"),weekdaysMin:"sö_må_ti_on_to_fr_lö".split("_"),months:"januari_februari_mars_april_maj_juni_juli_augusti_september_oktober_november_december".split("_"),monthsShort:"jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"),weekStart:1,yearStart:4,ordinal:function(e){var t=e%10;return "["+e+(1===t||2===t?"a":"e")+"]"},formats:{LT:"HH:mm",LTS:"HH:mm:ss",L:"YYYY-MM-DD",LL:"D MMMM YYYY",LLL:"D MMMM YYYY [kl.] HH:mm",LLLL:"dddd D MMMM YYYY [kl.] HH:mm",lll:"D MMM YYYY HH:mm",llll:"ddd D MMM YYYY HH:mm"},relativeTime:{future:"om %s",past:"för %s sedan",s:"några sekunder",m:"en minut",mm:"%d minuter",h:"en timme",hh:"%d timmar",d:"en dag",dd:"%d dagar",M:"en månad",MM:"%d månader",y:"ett år",yy:"%d år"}};return a.default.locale(d,null,true),d})); 
	} (sv$1));
	return sv$1.exports;
}

requireSv();

var weekOfYear$2 = {exports: {}};

var weekOfYear$1 = weekOfYear$2.exports;

var hasRequiredWeekOfYear;

function requireWeekOfYear () {
	if (hasRequiredWeekOfYear) return weekOfYear$2.exports;
	hasRequiredWeekOfYear = 1;
	(function (module, exports) {
		!function(e,t){module.exports=t();}(weekOfYear$1,(function(){var e="week",t="year";return function(i,n,r){var f=n.prototype;f.week=function(i){if(void 0===i&&(i=null),null!==i)return this.add(7*(i-this.week()),"day");var n=this.$locale().yearStart||1;if(11===this.month()&&this.date()>25){var f=r(this).startOf(t).add(1,t).date(n),s=r(this).endOf(e);if(f.isBefore(s))return 1}var a=r(this).startOf(t).date(n).startOf(e).subtract(1,"millisecond"),o=this.diff(a,e,true);return o<0?r(this).startOf("week").week():Math.ceil(o)},f.weeks=function(e){return void 0===e&&(e=null),this.week(e)};}})); 
	} (weekOfYear$2));
	return weekOfYear$2.exports;
}

var weekOfYearExports = requireWeekOfYear();
var weekOfYear = /*@__PURE__*/getDefaultExportFromCjs(weekOfYearExports);

dayjs.extend(weekOfYear);

/**
 * Limits a value to be between min and max (inclusive).
 *
 * @example
 *
 * ```ts
 * const min = FDate.fromIso("2004-08-01");
 * const max = FDate.fromIso("2007-05-31");
 *
 * clamp(FDate.fromIso("2005-12-31"), min, max); // -> FDate { 2005-12-31 } in range
 * clamp(FDate.fromIso("2004-07-31"), min, max); // -> FDate { 2004-08-01 } min
 * clamp(FDate.fromIso("2007-06-01"), min, max); // -> FDate { 2007-05-31 } max
 * ```
 *
 * @public
 * @since v6.12.0
 * @param value - The value to limit.
 * @param min - The lower bound (inclusive).
 * @param max - The upper bound (inclusive).
 * @returns A value between min and max (inclusive).
 */
function clamp(value, min, max) {
    if (value.isBefore(min)) {
        return min;
    }
    if (value.isAfter(max)) {
        return max;
    }
    return value;
}

/**
 * What format to use when formatting dates.
 *
 * @public
 */
var DateFormat;
(function (DateFormat) {
    /**
     * Format with weekday, day, month, year as a human-readable string.
     *
     * "onsdag 4 maj 2022"
     */
    DateFormat["FULL"] = "full";
    /**
     * Format with day, month, year as a human-readable string.
     *
     * "4 maj 2022"
     */
    DateFormat["LONG"] = "long";
    /**
     * Format according to ISO 8601 format.
     *
     * "2022-05-04"
     */
    DateFormat["ISO8601"] = "iso-8601";
    /**
     * Format YYYYMMDD
     *
     * "20220504"
     */
    DateFormat["YYYYMMDD"] = "YYYYMMDD";
})(DateFormat || (DateFormat = {}));

/**
 * What locale to use when formatting days.
 *
 * @public
 */
var Locale;
(function (Locale) {
    Locale["SWEDISH"] = "sv";
    Locale["ENGLISH"] = "en";
})(Locale || (Locale = {}));
function getDefaultLocale() {
    return Locale.SWEDISH;
}
let _locale = /* @__PURE__ */ getDefaultLocale();
/**
 * Reset current locale to its default value.
 *
 * @public
 */
function resetLocale() {
    _locale = getDefaultLocale();
}
/**
 * Set current locale.
 *
 * @public
 */
function setLocale(locale) {
    _locale = locale;
}
/**
 * Check if given value is a {@link Locale}.
 *
 * @public
 */
function isLocale(value) {
    if (!value) {
        return false;
    }
    const localeValues = Object.values(Locale);
    return localeValues.includes(value);
}
/**
 * Get current locale.
 *
 * Swedish locale is default.
 *
 * @public
 */
function getLocale() {
    return _locale;
}

/**
 * Days in a week.
 * MONDAY(1) to SUNDAY(7)
 *
 * @public
 */
var Weekday;
(function (Weekday) {
    Weekday[Weekday["MONDAY"] = 1] = "MONDAY";
    Weekday[Weekday["TUESDAY"] = 2] = "TUESDAY";
    Weekday[Weekday["WEDNESDAY"] = 3] = "WEDNESDAY";
    Weekday[Weekday["THURSDAY"] = 4] = "THURSDAY";
    Weekday[Weekday["FRIDAY"] = 5] = "FRIDAY";
    Weekday[Weekday["SATURDAY"] = 6] = "SATURDAY";
    Weekday[Weekday["SUNDAY"] = 7] = "SUNDAY";
})(Weekday || (Weekday = {}));

const namings = {
    [Locale.SWEDISH]: [
        {
            weekday: Weekday.MONDAY,
            name: "måndag",
            shortName: "mån",
        },
        {
            weekday: Weekday.TUESDAY,
            name: "tisdag",
            shortName: "tis",
        },
        {
            weekday: Weekday.WEDNESDAY,
            name: "onsdag",
            shortName: "ons",
        },
        {
            weekday: Weekday.THURSDAY,
            name: "torsdag",
            shortName: "tor",
        },
        {
            weekday: Weekday.FRIDAY,
            name: "fredag",
            shortName: "fre",
        },
        {
            weekday: Weekday.SATURDAY,
            name: "lördag",
            shortName: "lör",
        },
        {
            weekday: Weekday.SUNDAY,
            name: "söndag",
            shortName: "sön",
        },
    ],
    [Locale.ENGLISH]: [
        {
            weekday: Weekday.MONDAY,
            name: "Monday",
            shortName: "Mon",
        },
        {
            weekday: Weekday.TUESDAY,
            name: "Tuesday",
            shortName: "Tue",
        },
        {
            weekday: Weekday.WEDNESDAY,
            name: "Wednesday",
            shortName: "Wed",
        },
        {
            weekday: Weekday.THURSDAY,
            name: "Thursday",
            shortName: "Thu",
        },
        {
            weekday: Weekday.FRIDAY,
            name: "Friday",
            shortName: "Fri",
        },
        {
            weekday: Weekday.SATURDAY,
            name: "Saturday",
            shortName: "Sat",
        },
        {
            weekday: Weekday.SUNDAY,
            name: "Sunday",
            shortName: "Sun",
        },
    ],
};
/**
 * Returns naming details for each weekday.
 *
 * If no locale is specified, the current locale will be used.
 *
 * @public
 */
function getWeekdayNamings(locale) {
    const resolvedLocale = locale ?? getLocale();
    return namings[resolvedLocale];
}

const NBSP = "\u{A0}";
const ISO8601_YYYY_MM_DD = "YYYY-MM-DD";
// Non-breaking spaces keep a formatted date together as one unit, preventing it from wrapping across lines and improving readability and accessibility.
const formatter = {
    [Locale.SWEDISH]: {
        [DateFormat.FULL]: `dddd${NBSP}D${NBSP}MMMM${NBSP}YYYY`,
        [DateFormat.LONG]: `D${NBSP}MMMM${NBSP}YYYY`,
        [DateFormat.ISO8601]: ISO8601_YYYY_MM_DD,
        [DateFormat.YYYYMMDD]: "YYYYMMDD",
    },
    [Locale.ENGLISH]: {
        [DateFormat.FULL]: `dddd,${NBSP}D${NBSP}MMMM${NBSP}YYYY`,
        [DateFormat.LONG]: `D${NBSP}MMMM${NBSP}YYYY`,
        [DateFormat.ISO8601]: ISO8601_YYYY_MM_DD,
        [DateFormat.YYYYMMDD]: "YYYYMMDD",
    },
};
/**
 * Represents a date (with year, month and day).
 *
 * @public
 */
class FDate {
    value;
    constructor(value) {
        this.value = dayjs(value, ISO8601_YYYY_MM_DD, true).startOf("day");
    }
    /**
     * Create {@link FDate} with an invalid state.
     *
     * @internal
     */
    static invalid() {
        return new FDate("<invalid>");
    }
    /**
     * Create {@link FDate} from current date.
     *
     * ```
     * FDate.now()
     * ```
     *
     * @public
     */
    static now() {
        return new FDate();
    }
    /**
     * Create {@link FDate} from ISO8601 string.
     *
     * ```
     * FDate.fromIso("2022-04-20")
     * ```
     *
     * @public
     */
    static fromIso(value) {
        /* eslint-disable-next-line regexp/no-unused-capturing-group -- for consistency with `(?<month>)` */
        const match = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/.exec(value);
        if (match?.groups) {
            const date = new FDate(value);
            const { month } = match.groups;
            /* in dayjs (and native Date) when the day overflows (e.g. 31 feb)
             * it increases the month, this is not the desired behaviour so we
             * compare the parsed month with the original month, if they differ
             * an invalid FDate is returned instead.*/
            if (date.isValid() && date.month === Math.trunc(Number(month))) {
                return date;
            }
        }
        return this.invalid();
    }
    /**
     * Create {@link FDate} from `Date`.
     *
     * ```
     * FDate.fromDate(new Date())
     * ```
     *
     * @public
     */
    static fromDate(value) {
        return new FDate(value);
    }
    /**
     * Create {@link FDate} from year, month, day.
     *
     * ```
     * FDate.fromYearMonthDay(2023, 1, 1) // => 2023-01-01
     * FDate.fromYearMonthDay("2023", "01", "01") // => 2023-01-01
     * ```
     *
     * @public
     */
    static fromYearMonthDay(year, month, day) {
        const paddedMonth = month.toString().padStart(2, "0");
        const paddedDay = day.toString().padStart(2, "0");
        const iso = `${String(year)}-${paddedMonth}-${paddedDay}`;
        return this.fromIso(iso);
    }
    /**
     * Get the year.
     *
     * ```
     * FDate.now().year()// => 2022
     * ```
     *
     * @public
     */
    get year() {
        return this.value.year();
    }
    /**
     * Get the month.
     *
     * Months are one-indexed, so January is month 1.
     *
     * ```
     * FDate.now().month()// => 1-12
     * ```
     *
     * @public
     */
    get month() {
        return this.value.month() + 1;
    }
    /**
     * Get the week according to the Swedish locale.
     *
     * @public
     */
    get week() {
        return this.value.locale(Locale.SWEDISH).week();
    }
    /**
     * Get the day of the month.
     *
     * ```
     * FDate.now().day// => 1-31
     * ```
     *
     * @public
     */
    get day() {
        return this.value.date();
    }
    /**
     * Get the name of the month.
     *
     * ```
     * FDate.now().monthName// => January
     * ```
     *
     * @public
     */
    get monthName() {
        if (this.isValid()) {
            return this.value.locale(getLocale()).format("MMMM");
        }
        return "";
    }
    /**
     * Get the short name of the month.
     *
     * ```
     * FDate.now().monthNameShort// => Jan
     * ```
     *
     * @public
     */
    get monthNameShort() {
        if (this.isValid()) {
            return this.value.locale(getLocale()).format("MMM");
        }
        return "";
    }
    /**
     * Get the name of the day.
     *
     * ```
     * FDate.now().dayName// => Monday
     * ```
     *
     * @public
     */
    get dayName() {
        if (this.isValid()) {
            return this.value.locale(getLocale()).format("dddd");
        }
        return "";
    }
    /**
     * Get the short name of the day.
     *
     * ```
     * FDate.now().dayNameShort// => Mon
     * ```
     *
     * @public
     */
    get dayNameShort() {
        if (this.isValid()) {
            return this.value.locale(getLocale()).format("ddd");
        }
        return "";
    }
    /**
     * Get number of the day in a week.
     * Returns `Weekday` enum.
     * If date is invalid, `0` is returned.
     *
     * ```
     * FDate.now().weekDay// => Weekday.MONDAY / 1
     * ```
     *
     * @public
     */
    get weekDay() {
        if (!this.isValid()) {
            return 0;
        }
        const result = Math.trunc(Number(this.value.format("d")));
        if (!result) {
            return Weekday.SUNDAY;
        }
        /* eslint-disable-next-line @typescript-eslint/no-unsafe-enum-assignment -- technical debt */
        return result;
    }
    /**
     * This returns a `boolean` indicating whether the FDate object contains a valid date or not.
     *
     * ```
     * FDate().isValid()// => boolean
     * ```
     *
     * @public
     */
    isValid() {
        return this.value.isValid();
    }
    /**
     * Returns a cloned {@link FDate} object and set it to the start of month.
     *
     * @public
     */
    startOfMonth() {
        return new FDate(this.value.startOf("month"));
    }
    /**
     * Returns a cloned {@link FDate} object and set it to the end of month.
     *
     * @public
     */
    endOfMonth() {
        return new FDate(this.value.endOf("month"));
    }
    /**
     * Returns a new {@link FDate} object with a specified amount of days added.
     * Specify a negative amount in order to subtract days.
     *
     * ```
     * FDate().addDays(7)// => FDate
     * ```
     *
     * @public
     */
    addDays(value) {
        return new FDate(this.value.add(value, "day"));
    }
    /**
     * Returns a cloned {@link FDate} object with a specified amount of months added.
     * Specify a negative amount in order to subtract months.
     *
     * ```
     * FDate().addMonths(7)// => FDate
     * ```
     *
     * @public
     */
    addMonths(value) {
        return new FDate(this.value.add(value, "month"));
    }
    /**
     * Returns a new {@link FDate} object with a specified amount of years added.
     * Specify a negative amount in order to subtract years.
     *
     * ```
     * FDate().addYears(7)// => FDate
     * ```
     *
     * @public
     */
    addYears(value) {
        return new FDate(this.value.add(value, "year"));
    }
    /**
     * Returns a new {@link FDate} object with the date before This one.
     *
     * @public
     * @since v6.12.0
     */
    previous() {
        return this.addDays(-1);
    }
    next() {
        return this.addDays(1);
    }
    /**
     * Compares two {@link FDate} objects and returns `true` if they represent the
     * same date.
     *
     * Invalid dates always returns `false`.
     *
     * @public
     * @param rhs - The date to compare with.
     * @returns `true` if the dates represent the same date.
     */
    equals(rhs) {
        if (typeof rhs === "string") {
            rhs = FDate.fromIso(rhs);
        }
        return this.value.isSame(rhs.value, "day");
    }
    /**
     * Returns true if this date is before given date.
     *
     * If the dates are the same this function returns false.
     */
    isBefore(rhs) {
        if (typeof rhs === "string") {
            rhs = FDate.fromIso(rhs);
        }
        return this.value.isBefore(rhs.value, "day");
    }
    /**
     * Returns true if this date is after given date.
     *
     * If the dates are the same this function returns false.
     */
    isAfter(rhs) {
        if (typeof rhs === "string") {
            rhs = FDate.fromIso(rhs);
        }
        return this.value.isAfter(rhs.value, "day");
    }
    /**
     * Compares two {@link FDate} objects. Returns and integer indicating whenever
     * `a` comes before or after or is equal to `b`.
     *
     * - `-1` if `a` comes before `b`.
     * - `0` if `a` and `b` are the same date.
     * - `1` if `a` comes after `b`.
     *
     * If either or both date is invalid the result is undefined behaviour and
     * should not be relied on. Use {@link FDate.isValid} to ensure validity
     * first, e.g. `myArray.filter(it => it.isValid())` before sorting.
     *
     * @public
     * @param a - First date object to compare.
     * @param b - Second date object to compare.
     * @returns `-1`, `0` or `1`
     */
    static compare(a, b) {
        if (typeof a === "string") {
            a = this.fromIso(a);
        }
        if (typeof b === "string") {
            b = this.fromIso(b);
        }
        const aInvalid = !a.isValid();
        const bInvalid = !b.isValid();
        if (aInvalid || bInvalid) {
            if (aInvalid && bInvalid) {
                return 0;
            }
            if (aInvalid) {
                return 1;
            }
            return -1;
        }
        if (a.equals(b)) {
            return 0;
        }
        if (a.isBefore(b)) {
            return -1;
        }
        return 1;
    }
    /**
     * Returns a string representation of the date.
     *
     * ```
     * FDate().toString() // "2022-05-04"
     * FDate().toString(DateFormat.FULL) // "onsdag 4 maj 2022"
     * FDate().toString(DateFormat.LONG) // "4 maj 2022"
     * FDate().toString(DateFormat.ISO8601) // "2022-04-20"
     * ```
     *
     * @public
     * @param format - Format to use.
     */
    toString(format = DateFormat.ISO8601) {
        if (this.isValid()) {
            const template = formatter[getLocale()][format];
            return this.value.locale(getLocale()).format(template);
        }
        return "";
    }
    /**
     * To serialize as an ISO8601 string.
     *
     * ```
     * FDate().toJSON() // "2019-01-25"
     * ```
     *
     * @public
     */
    toJSON() {
        return this.toString(DateFormat.ISO8601);
    }
}

/**
 * Represents a year.
 *
 * @public
 * @since v6.12.0
 */
class FYear {
    _value;
    constructor(value) {
        if (Math.round(value) === value) {
            this._value = value;
        }
        else {
            this._value = NaN;
        }
    }
    /**
     * Create {@link FYear} from current date.
     *
     * @example
     *
     * ```ts
     * FYear.now();
     * ```
     *
     * @public
     */
    static now() {
        const value = new Date().getFullYear();
        return new FYear(value);
    }
    /**
     * Create {@link FYear} from a year (stored as number or string with four
     * digits).
     *
     * @example
     *
     * ```ts
     * FYear.fromYear(1999);
     * FYear.fromYear("1999");
     * ```
     *
     * @public
     * @param value - The year to set the `FYear` object to.
     */
    static fromYear(value) {
        const parsed = typeof value === "string" ? Math.trunc(Number(value)) : value;
        return new FYear(parsed);
    }
    /**
     * Create {@link FYear} from an `FDate` or `Date` object.
     *
     * @example
     *
     * ```ts
     * FYear.fromDate(FDate.now());
     * FYear.fromDate(new Date());
     * ```
     *
     * @public
     * @param value - The date to get year from.
     */
    static fromDate(value) {
        if (value instanceof Date) {
            return new FYear(value.getFullYear());
        }
        return new FYear(value.year);
    }
    /**
     * Get the year as number (four digits)
     *
     * ```
     * FYear.now().value; // => 1999
     * ```
     *
     * @public
     */
    get value() {
        return this._value;
    }
    /**
     * This returns a `boolean` indicating whether the FYear object contains a
     * valid year or not.
     *
     * ```
     * FYear().isValid(); // => boolean
     * ```
     *
     * @public
     */
    isValid() {
        return !Number.isNaN(this._value);
    }
    /**
     * Returns a new {@link FYear} object with a specified amount of years
     * added. Specify a negative amount in order to subtract years.
     *
     * ```
     * FYear().addYears(7); // => FYear
     * ```
     *
     * @public
     * @param amount - The amount of years to add to this one.
     */
    addYears(amount) {
        return new FYear(this._value + amount);
    }
    /**
     * Returns a new {@link FYear} object with the year before this one.
     *
     * ```
     * FYear(2025).previous(); // => FYear { 2024 }
     * ```
     *
     * @public
     */
    previous() {
        return this.addYears(-1);
    }
    /**
     * Returns a new {@link FYear} object with the year after this one.
     *
     * ```
     * FYear(2025).next(); // => FYear { 2026 }
     * ```
     *
     * @public
     */
    next() {
        return this.addYears(1);
    }
    /**
     * Compares two {@link FYear} objects and returns `true` if they represent
     * the same year.
     *
     * Invalid dates always returns `false`.
     *
     * @public
     * @param rhs - The year to compare with.
     * @returns `true` if the years are the same.
     */
    equals(rhs) {
        return this._value === FYear.toValue(rhs);
    }
    /**
     * Returns true if this year is before given year.
     *
     * If the years are the same this function returns false.
     *
     * @public
     * @param rhs - The year to compare with.
     * @returns `true` if this year is before given year.
     */
    isBefore(rhs) {
        return this._value < FYear.toValue(rhs);
    }
    /**
     * Returns true if this year is after given year.
     *
     * If the years are the same this function returns false.
     *
     * @public
     * @param rhs - The year to compare with.
     * @returns `true` if this year is after given year.
     */
    isAfter(rhs) {
        return this._value > FYear.toValue(rhs);
    }
    /**
     * Compares two {@link FYear} objects. Returns and integer indicating
     * whenever `a` comes before or after or is equal to `b`.
     *
     * - `-1` if `a` comes before `b`.
     * - `0` if `a` and `b` are the same year.
     * - `1` if `a` comes after `b`.
     *
     * If either or both years is invalid the result is undefined behaviour and
     * should not be relied on. Use {@link FYear.isValid} to ensure validity
     * first, e.g. `myArray.filter(it => it.isValid())` before sorting.
     *
     * @example
     *
     * ```ts
     * yearArray.sort(FYear.compare);
     * ```
     *
     * @public
     * @param a - First year object to compare.
     * @param b - Second year object to compare.
     * @returns `-1`, `0` or `1`
     */
    static compare(a, b) {
        const ax = this.toFYear(a);
        const bx = this.toFYear(b);
        const aInvalid = !ax.isValid();
        const bInvalid = !bx.isValid();
        if (aInvalid || bInvalid) {
            if (aInvalid && bInvalid) {
                return 0;
            }
            if (aInvalid) {
                return 1;
            }
            return -1;
        }
        return Math.max(Math.min(ax._value - bx._value, 1), -1);
    }
    /**
     * Returns a string representation of the year.
     *
     * @public
     */
    toString() {
        if (this.isValid()) {
            return String(this._value);
        }
        return "";
    }
    /**
     * Serializes to a JSON value.
     *
     * @public
     */
    toJSON() {
        if (this.isValid()) {
            return this._value;
        }
        return null;
    }
    /**
     * @internal
     */
    static toFYear(value) {
        if (value instanceof this) {
            return value;
        }
        return this.fromYear(value);
    }
    /**
     * @internal
     */
    static toValue(value) {
        return this.toFYear(value)._value;
    }
}

/**
 * Create and iterator for looping over a date period, e.g. every date between
 * `begin` and `end`. Both `begin` and `end` will be included.
 *
 * Since this is an iterator remember evaluation is lazy and to use
 * `Array.from(..)` if you need a proper array.
 *
 * @example
 *
 * Loop over every date between begin and end:
 *
 * ```ts
 * for (const date of range(begin, end)) {
 *     // do something with date
 * }
 * ```
 *
 * Save an array with all dates between begin and end:
 *
 * ```ts
 * const dates = Array.from(range(begin, end))
 * ```
 *
 * @public
 * @param begin - First date (inclusive)
 * @param end - Last date (inclusive)
 */
function* range(begin, end) {
    if (end.isBefore(begin)) {
        /* eslint-disable-next-line @typescript-eslint/no-base-to-string -- the types this will be used with will have a proper toString() method */
        const message = `Begin (${begin.toString()}) must be earlier or equal to end (${end.toString()})`;
        throw new Error(message);
    }
    /* this refers to the date directly after the end */
    const last = end.next();
    for (let it = begin; !it.equals(last); it = it.next()) {
        yield it;
    }
}

/**
 * Returns days in period grouped by week.
 *
 * @public
 */
function groupByWeek(begin, end) {
    const result = [];
    let days;
    for (const dayIterator of range(begin, end)) {
        if (!days || dayIterator.weekDay === Weekday.MONDAY) {
            days = [];
            result.push({ week: dayIterator.week, days });
        }
        days.push(dayIterator);
    }
    return result;
}

export { DateFormat, FDate, FYear, Locale, Weekday, clamp, getLocale, getWeekdayNamings, groupByWeek, isLocale, range, resetLocale, setLocale };
//# sourceMappingURL=index.js.map
