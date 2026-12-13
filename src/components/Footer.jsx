export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer-brand" href="#home">
        <span className="brand-mark">SD</span>
        <span>Soumyojit Dey</span>
      </a>
      <p>BCA (Honours) Student <span>·</span> Fresher</p>
      <a className="back-to-top" href="#home">
        Back to top <span aria-hidden="true">↑</span>
      </a>
      <span className="footer-copyright">© {new Date().getFullYear()}</span>
    </footer>
  );
}
