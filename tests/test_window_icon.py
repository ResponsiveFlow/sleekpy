import pytest

from sleekpy.native.window_icon import _create_windows_app_id


@pytest.mark.parametrize('title, expected', [
    ('My App', 'sleekpy.My_App'),
    ('SleekPy', 'sleekpy.SleekPy'),
    ('hello world 123', 'sleekpy.hello_world_123'),
    ('', 'sleekpy.app'),
    ('!!!@@@###', 'sleekpy.app'),
    ('  spaces  ', 'sleekpy.spaces'),
    ('a' * 200, 'sleekpy.' + 'a' * 121),
])
def test_create_windows_app_id(title: str, expected: str) -> None:
    assert _create_windows_app_id(title) == expected
