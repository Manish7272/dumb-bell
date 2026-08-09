class PushupLogic:

    def __init__(self):
        self.count = 0
        self.direction = 0

    def update(self, left_angle, right_angle):

        avg_angle = (left_angle + right_angle) / 2

        # Going Down
        if avg_angle > 160:
            self.direction = 0

        # Going Up
        if avg_angle < 70 and self.direction == 0:
            self.count += 1
            self.direction = 1

        return self.count