# Pull Request #020: Nationwide Domestic Flight Transit Network

## Title
feat(transit): build domestic flight network matrix across 60 Indian airports

## Author
Lakshmi Kala (@lakshmikala-ai)

**Status:** Merged

## Description
This PR introduces the offline flight transit dataset powering Travelov's multi-modal routing engine without third-party API dependencies:
- Indexes 60+ Indian commercial airports with precise coordinates.
- 400+ daily scheduled flights connecting Tier-1 metros to regional leisure destinations.
- Flight duration and pricing matrices based on geodetic distance and airport check-in buffers.

## Related Issue
Closes #020
