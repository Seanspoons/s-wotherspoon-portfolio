import { Link } from "react-router-dom";

type ScreenProps = {
  screen: "live" | "activity" | "clip" | "history";
  alt: string;
  caption: string;
};

function PhoneScreenshot({ screen, alt, caption }: ScreenProps) {
  const src = `/articles/havenview-${screen}-v2.jpg`;

  return (
    <figure className="w-full max-w-[260px] space-y-2">
      <a href={src} className="block overflow-hidden rounded-xl bg-surface ring-1 ring-primary/5">
        <img src={src} alt={alt} width={402} height={810} className="w-full" loading="lazy" />
      </a>
      <figcaption className="text-center text-xs text-slate-500">{caption}</figcaption>
    </figure>
  );
}

export default function HavenViewV2Article() {
  return (
    <div className="space-y-6 text-sm text-slate-700">
      {/* Intro */}
      <section className="space-y-2">
        <p>
          In December 2025, I wrote about the first version of HavenView, a
          self-hosted home security hub I built for my family. It ran on a
          Raspberry Pi 5 at my parents’ house and let us watch our Reolink
          cameras live and review motion clips stored on an external SSD.
        </p>
        <p>
          Since then, I’ve moved HavenView to a dedicated Ubuntu server and
          added 24/7 recording for both cameras. We still use the Activity
          tab to find motion events, but we can now open an event in History
          and rewind past the start of the clip.
        </p>
        <p className="rounded-lg bg-surface px-4 py-3 text-xs text-slate-600 ring-1 ring-primary/5">
          I covered the original hardware, architecture and motion recording
          setup in{" "}
          <Link className="text-accent underline underline-offset-2" to="/articles/havenview-v1">
            HavenView v1
          </Link>.
        </p>
        <p className="text-xs text-slate-500">
          Stack: FastAPI • React • WebRTC • go2rtc • FFmpeg • PostgreSQL •
          Redis • Docker • Ubuntu Server • Supabase Auth • Cloudflare Tunnel • Coturn
        </p>
      </section>

      {/* System-level architecture */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-primary">System architecture</h2>
        <p>
          The two cameras are a Reolink RLC-811A mounted above the garage and a
          Reolink Wi-Fi doorbell at the front door. The hub pulls both video
          streams over the home network using RTSP and serves a low-latency
          live view to phones and desktop browsers over WebRTC.
        </p>
        <p>
          Cloudflare Pages hosts the React web app, Supabase handles sign-in
          and Cloudflare Tunnel provides remote access to the FastAPI backend.
          I also run Coturn on a small virtual private server to relay live
          video when the browser can’t establish a direct connection to the hub.
        </p>
        <figure className="space-y-2">
          <a
            className="block overflow-hidden rounded-xl bg-surface ring-1 ring-primary/5"
            href="/articles/havenview-architecture-v2.svg"
          >
            <img
              src="/articles/havenview-architecture-v2.svg"
              width={1800}
              height={1100}
              alt="Two cameras record to the Ubuntu hub at home. The hub backs up footage to an off-site TerraMaster NAS."
              className="w-full"
            />
          </a>
          <figcaption className="text-xs text-slate-500">
            HavenView system architecture — local recording on the Ubuntu
            server with an off-site backup on a TerraMaster NAS.
          </figcaption>
        </figure>
      </section>

      {/* Hub internals */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-primary">HavenView Hub internals</h2>
        <p>
          I repurposed an older desktop with an Intel Core i7-7700K and 16 GB
          of RAM for the hub. Ubuntu Server and Docker run off the SSD, with
          a separate 4 TB WD Purple hard drive for the recordings. I back up
          the recordings from both cameras to a TerraMaster NAS at my condo,
          so there’s a second copy outside my parents’ house.
        </p>
        <p>
          The hub already receives the full-resolution streams for live viewing.
          To avoid opening a second connection to each camera, I set up the
          recording workers to use those same feeds. The garage recorder gets
          its 4K HEVC stream from the WebRTC relay and the doorbell recorder
          gets its portrait H.264 stream from go2rtc.
        </p>
        <figure className="space-y-2">
          <a
            className="block overflow-hidden rounded-xl bg-surface ring-1 ring-primary/5"
            href="/articles/havenview-hub-ubuntu-server-architecture-v2.svg"
          >
            <img
              src="/articles/havenview-hub-ubuntu-server-architecture-v2.svg"
              width={1800}
              height={1100}
              alt="The garage relay and go2rtc feed both live viewing and recording. The hub stores video on the hard drive and indexes it in PostgreSQL."
              className="w-full"
            />
          </a>
          <figcaption className="text-xs text-slate-500">
            Internal architecture of the HavenView hub — switching to a lower
            quality live view on my phone has no effect on the 4K recording
            from the garage camera.
          </figcaption>
        </figure>
        <p>
          FFmpeg copies the original video and AAC audio into roughly 30-second
          files without re-encoding either stream. As each file closes, the
          recorder verifies that it decodes, checks the timestamps and writes
          the start and end times to PostgreSQL. The History tab uses this
          index to show which parts of the day have footage available.
        </p>
      </section>

      {/* Recording and retention */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-primary">Why I added continuous recording</h2>
        <p>
          Motion clips worked well when we knew which event to look for. If a
          car was already in the driveway at the start of a clip, though, we
          could only tell when it arrived if the camera had picked it up in
          an earlier event. I wanted to be able to go back a few minutes
          on either camera regardless of what it detected.
        </p>
        <p>
          HavenView now uses the camera ID and timestamps from each event to
          look up the footage. In one of my first tests, a 15-second vehicle
          detection on the garage camera played back as a 35-second clip in 4K.
          The player included ten seconds on either side of the event without
          creating a second copy of the video.
        </p>
        <p>
          I measured an average combined bitrate of 10.94 Mb/s over 35 minutes.
          That works out to roughly 118 GB per day, or just over 2 TB for
          the 18 days I’ve configured HavenView to keep. The remaining space
          gives us room for saved clips and variations in bitrate.
        </p>
      </section>

      {/* Capabilities */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-primary">Core capabilities in v2</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <span className="font-medium">Live view.</span> Watch either camera
            individually or both in a grid, with independent quality controls
            for each feed.
          </li>
          <li>
            <span className="font-medium">Activity.</span> Search and filter
            motion events by camera, open a clip from its thumbnail and adjust
            the start and end times.
          </li>
          <li>
            <span className="font-medium">History.</span> Choose a camera and
            date, scrub through the recording timeline and create a clip from
            any available footage, even if there was no motion event.
          </li>
          <li>
            <span className="font-medium">Retention &amp; saving.</span> Saved
            clips protect the underlying files from cleanup. Overlapping clips
            can share the same files, and unsaved footage can expire early
            if the drive runs low on space.
          </li>
          <li>
            <span className="font-medium">Downloads.</span> The hub assembles
            an MP4 on demand. Copying the original media can include some
            extra footage at either end, so the download shows the actual
            time range.
          </li>
        </ul>
      </section>

      {/* Classic UI */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-primary">UI snapshots</h2>
        <p>
          HavenView’s Classic interface is mobile-first. The Live tab brings
          together the camera feeds and recent activity, while Activity has
          the full list of events and filters. Camera footage, thumbnails
          and event times are blurred here for privacy.
        </p>
        <div className="flex flex-wrap items-start justify-center gap-6 pt-1">
          <PhoneScreenshot
            screen="live"
            alt="HavenView Classic showing the garage camera in 4K with recent motion events below the live view."
            caption="Live — camera selection, stream quality and recent motion events."
          />
          <PhoneScreenshot
            screen="activity"
            alt="Activity showing search, filters and vehicle detections from the garage camera."
            caption="Activity — searchable motion events with video previews."
          />
        </div>

        <h3 className="text-sm font-semibold text-primary">Clip playback and History</h3>
        <p>
          Opening an event from Activity brings up the clip player.{" "}
          <span className="font-medium">View in History</span> opens the
          same camera at the time of the event. In the example below, the
          36-second clip is part of a 15-minute window. The dots mark the
          three motion events. The green bar shows all the footage we can
          play back, including the time between those events.
        </p>
        <div className="flex flex-wrap items-start justify-center gap-6 pt-1">
          <PhoneScreenshot
            screen="clip"
            alt="A 36-second garage clip with controls to download, save, adjust the clip range or open History."
            caption="Clip playback — a vehicle detection from the garage camera."
          />
          <PhoneScreenshot
            screen="history"
            alt="Garage camera History showing a 15-minute recording timeline with three motion event markers."
            caption="History — the same event on the continuous recording timeline."
          />
        </div>
      </section>

      {/* Implementation challenges */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-primary">Implementation challenges</h2>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-primary">4K live streaming in Safari</h3>
          <p>
            When I first tested the garage camera remotely in Safari, the 4K
            feed would freeze and then jump ahead. The camera was sending
            roughly 12.5 frames per second, but in two tests Safari was only
            decoding three to five.
          </p>
          <p>
            I wanted to keep the original 4K stream without having to re-encode
            it on the server. I modified the WebRTC relay to start forwarding
            parts of each HEVC frame as they arrived. I also spaced out the
            outgoing packets so the browser wouldn’t receive an entire 4K
            frame in one burst.
          </p>
          <p>
            I tested the updated relay with both cameras open in the grid for
            just over four minutes. Safari decoded the garage feed at its
            original 3840 × 2160 resolution, averaging 12.5 frames per second
            with no reported freezes on that feed.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-primary">Automatic recording recovery</h3>
          <p>
            In December, both recorders stopped within about 12 seconds of
            each other. I could still watch both cameras live, but the gap
            in History kept growing.
          </p>
          <p>
            I traced the recording failures to timestamps jumping backwards
            on both streams. Each recorder correctly rejected the affected
            file, but then got stuck on that same file during recovery.
          </p>
          <p>
            I updated the recorder to decode the file a second time. If that
            check confirms the same timestamp issue, the recorder keeps the
            file for debugging, marks the gap in History and automatically
            starts a new recording session.
          </p>
          <p>
            I also added a warning to the Live tab so my family can see when
            a camera is online but isn’t recording. After deploying the fix,
            I saw the warning clear automatically and verified that I could
            play back new footage from both cameras in History.
          </p>
        </div>
      </section>
    </div>
  );
}
