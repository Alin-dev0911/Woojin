import logo from "/logo.png";
import "./VisitOurOffice.css";

export default function VisitOurOffice() {
	return (
    <section className="visit-office">
      <div className="visit-office__container">
        <div className="visit-office__heading">
          <h2>Visit Our Office</h2>

          <p>
            Located in the heart of Gangnam, Seoul, WOOJIN GLOBAL connects Korea
            with international markets through beauty, healthcare, and global
            trade solutions.
          </p>
        </div>

        <div className="visit-office__map">
	<iframe
		title="Woojin Global Office"
		src="https://www.google.com/maps?q=37.51438956899631,127.01729167982006&z=19&output=embed"
		allowFullScreen
		loading="lazy"
		referrerPolicy="strict-origin-when-cross-origin"
	/>

	<div className="office-card">
        <img src={logo} alt="Woojin Global" />
		<p>
			2nd Floor, 44 Gangnam-daero 97-gil
			<br />
			Seocho-gu, Seoul, Republic of Korea
		</p>

		<a
			href="https://maps.google.com/?q=37.51438956899631,127.01729167982006"
			target="_blank"
			rel="noopener noreferrer"
		>
			Open in Google Maps →
		</a>
	</div>
</div>
      </div>
    </section>
  );
}