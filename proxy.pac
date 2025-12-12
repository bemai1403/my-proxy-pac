function FindProxyForURL(url, host) {
    // دامنه‌های یوتیوب و گوگل (برای پخش HD روان)
    if (dnsDomainIs(host, ".youtube.com") ||
        dnsDomainIs(host, ".googlevideo.com") ||
        dnsDomainIs(host, ".ytimg.com") ||
        dnsDomainIs(host, ".ggpht.com") ||
        shExpMatch(host, "*youtube*") ||
        shExpMatch(host, "*googlevideo*")) {
        // failover به ۱۰ پروکسی US elite/anonymous تازه (دسامبر ۲۰۲۵)
        return "PROXY 216.229.112.25:8080; " +
               "PROXY 34.234.201.164:80; " +
               "PROXY 144.125.164.158:8080; " +
               "PROXY 74.50.77.58:9090; " +
               "PROXY 144.125.164.222:8080; " +
               "PROXY 136.61.112.82:8080; " +
               "PROXY 152.70.137.18:8888; " +
               "PROXY 199.217.98.100:2525; " +
               "PROXY 52.188.28.218:3128; " +
               "PROXY 52.202.30.36:80; " +
               "DIRECT";
    }
    // بقیه مستقیم
    return "DIRECT";
}
