import unittest
from scripts.export_brand_assets import validate_svg

GOOD = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-label="safe"><rect width="32" height="32"/></svg>'

class SVGSecurityTests(unittest.TestCase):
 def test_allow_simple_local(self):
  self.assertTrue(validate_svg(GOOD, "safe.svg")["accessible"])
 def test_deny_script(self):
  data = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-label="bad"><script>alert(1)</script></svg>'
  with self.assertRaises(ValueError):
   validate_svg(data, "bad.svg")
 def test_deny_remote_image(self):
  data = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-label="bad"><image href="https://evil.test/p.png"/></svg>'
  with self.assertRaises(ValueError):
   validate_svg(data, "bad.svg")
 def test_deny_event_handler(self):
  data = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-label="bad" onload="alert(1)"/>'
  with self.assertRaises(ValueError):
   validate_svg(data, "bad.svg")
 def test_deny_missing_a11y(self):
  data = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"/>'
  with self.assertRaises(ValueError):
   validate_svg(data, "bad.svg")

if __name__ == "__main__":
 unittest.main()
