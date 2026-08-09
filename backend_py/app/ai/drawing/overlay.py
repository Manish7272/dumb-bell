import cv2


class OverlayDrawer:

    @staticmethod
    def draw_joint(frame, point, color=(0, 0, 255)):

        cv2.circle(
            frame,
            tuple(point),
            10,
            color,
            -1
        )

    @staticmethod
    def draw_line(frame, p1, p2, color=(255, 255, 255)):

        cv2.line(
            frame,
            tuple(p1),
            tuple(p2),
            color,
            4
        )

    @staticmethod
    def draw_text(
        frame,
        text,
        position,
        color=(255,255,255)
    ):

        cv2.putText(
            frame,
            text,
            position,
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            color,
            2
        )